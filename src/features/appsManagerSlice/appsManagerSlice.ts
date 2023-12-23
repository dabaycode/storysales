import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { CollabaratorRole, groupsSlice, informSlice, MessageTypes } from '@features';
import { UserSubscriptionStatus, UserPlan } from '@features/user/types';
import { asyncForEach } from '@utils';
import i18n from '../../i18n/i18n';
import {
  App,
  FormState,
  AppState,
  LocaleType,
  SettingsType,
  SavingStatus,
  AppStatus
} from './types';

const initialState: AppState = {
  appsList: [],
  status: 'idle',
  isFirstUsing: false,
  savingStatus: 'saved',
  current: null,
  appLocalization: null,
  currentLocale: undefined,
  title: '',
  settings: {
    groupView: {
      ios: 'circle',
      android: 'circle',
      react: 'circle',
      web: 'circle'
    },
    fonts: [],
    defaultWidgetsContent: {},
    isShowMockup: false
  },
  sdkToken: '',
  locales: []
};

export const appsManagerSlice = createSlice({
  name: 'appsManager',
  initialState,
  reducers: {
    reset: () => initialState,
    initApps: (state, action: PayloadAction<AppState['appsList']>) => {
      state.appsList = action.payload;
      state.status = 'loaded';
    },
    initLocales: (state, action: PayloadAction<AppState['locales']>) => {
      state.locales = action.payload;
    },
    addAppLocalization: (state, action: PayloadAction<{ id: string; language: LocaleType }>) => {
      if (
        !state.appLocalization.languages.find(
          (item: LocaleType) => item.shortName === action.payload.language.shortName
        )
      ) {
        state.appLocalization.languages = [
          ...state.appLocalization.languages,
          action.payload.language
        ];

        const app = state.appsList.find((item: any) => item.id === action.payload.id);

        if (app) {
          app.appLocalization.languages = [
            ...app.appLocalization.languages,
            action.payload.language
          ];
        }
      }
    },
    removeAppLocalization: (state, action: PayloadAction<string>) => {
      const newLocales = state.appLocalization.languages.filter(
        (item: any) => item.shortName !== action.payload
      );

      if (action.payload === state.appLocalization.default) {
        state.appLocalization.default = newLocales[0].shortName;
      }

      state.appLocalization.languages = newLocales;
    },
    setDefaultLanguage: (state, action: PayloadAction<string>) => {
      state.appLocalization.default = action.payload;
      state.currentLocale = action.payload;
    },
    setIsFirstUsing: (state, action: PayloadAction<boolean>) => {
      state.isFirstUsing = action.payload;
    },
    setCurrentLocale: (state, action: PayloadAction<string>) => {
      state.currentLocale = action.payload;
    },
    setSettings: (state, action: PayloadAction<SettingsType>) => {
      state.settings = action.payload;
    },
    setTitle: (state, action: PayloadAction<string>) => {
      state.title = action.payload;
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    setSavingStatus: (state, action: PayloadAction<SavingStatus>) => {
      state.savingStatus = action.payload;
    },
    selectApp: (state, action: PayloadAction<App>) => {
      state.current = action.payload.id;
      state.title = action.payload.title as string;
      state.sdkToken = action.payload.sdkToken as string;
      state.settings = action.payload.settings;
      state.share = action.payload.share;
      state.appLocalization = action.payload.appLocalization;

      if (action.payload.appLocalization) {
        state.currentLocale = action.payload.appLocalization.default;
      }
    },
    createApp: (state, action: PayloadAction<App>) => {
      state.appsList = state.appsList.concat([action.payload]);
    },
    updateApp: (state, action: PayloadAction<App>) => {
      state.appsList = state.appsList.map((app) =>
        app.id === action.payload.id ? { ...app, ...action.payload } : app
      );
      state.savingStatus = 'saved';
    },
    removeApp: (state, action: PayloadAction<string>) => {
      const findIndex = state.appsList.findIndex(({ id }) => id === action.payload);
      state.appsList.splice(findIndex, 1);
    }
  }
});

export const fetchCreateApp = createAsyncThunk(
  'appsManager/fetchCreateApp',
  async (form: FormState, { dispatch, getState }) => {
    const { data } = await API.apps.create(form);
    const state = getState();

    const appLocalization = {
      ...form.localization,
      languages: form.localization.languages.map((langItem: string) =>
        // @ts-ignore
        state.appManager.locales.find((locale: any) => locale.shortName === langItem)
      )
    };

    if (data && !data.error) {
      const { data: appData } = await API.apps.get({ appId: data.data.id });

      if (appData && !appData.error) {
        const payload = {
          id: appData.data.id,
          title: appData.data.title,
          sdkToken: appData.data.sdk_token,
          settings: appData.data.settings,
          share: appData.data.share,
          appLocalization,
          status: appData.data.status,
          ownerId: appData.data.user_id,
          userSubscriptionStatus: appData.data.user_subscription_status,
          userPlan: appData.data.user_plan,
          collaboratorRole: appData.data.collaboration_role
        };

        dispatch(appsManagerSlice.actions.createApp(payload));
        dispatch(appsManagerSlice.actions.selectApp(payload));
        dispatch(groupsSlice.actions.reset());

        return appData.data.id;
      }
    }

    return '';
  }
);

export const fetchUpdateApp = createAsyncThunk(
  'appsManager/fetchUpdateApp',
  async (
    params: {
      id: string;
      appLocalization?: any;
      title?: string;
      groupView?: string;
      sdkToken?: string;
      iosAppId?: string;
      settings?: any;
      androidAppId?: string;
      settingAndroid?: any;
      settingIos?: any;
      share?: boolean;
      status?: AppStatus;
      ownerId?: string;
      userSubscriptionStatus?: UserSubscriptionStatus;
      userPlan?: UserPlan;
      collaboratorRole?: CollabaratorRole;
      noNotification?: boolean;
    },
    { dispatch, getState }
  ) => {
    dispatch(appsManagerSlice.actions.setSavingStatus('saving'));
    const state = getState() as any;
    const app = state.appManager.appsList.filter((item: App) => item.id === params.id)[0];
    const { data } = await API.apps.update({ ...app, ...params });

    if (data.data && !data.error) {
      dispatch(
        appsManagerSlice.actions.updateApp({
          ...app,
          ...params
        })
      );

      if (params.id === state.appManager.current && params.settings) {
        dispatch(
          appsManagerSlice.actions.setSettings({
            ...app.settings,
            ...params.settings
          })
        );
      }

      if (params.id === state.appManager.current && params.title) {
        dispatch(appsManagerSlice.actions.setTitle(params.title));
      }

      if (!params.noNotification) {
        dispatch(
          informSlice.actions.addMessage({
            type: MessageTypes.SUCCESS,
            text: i18n.t('notification.apps.updated')
          })
        );
      }
    } else if (!params.noNotification) {
      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.ERROR,
          text: i18n.t('notification.apps.updateError')
        })
      );
    }
  }
);

export const fetchGetLocales = createAsyncThunk(
  'appsManager/fetchGetLocales',
  async (params, { dispatch }) => {
    const { data } = await API.apps.getLocales();

    if (data.data && !data.error) {
      dispatch(
        appsManagerSlice.actions.initLocales(
          data.data.map((item: any) => ({
            name: item.name,
            shortName: item.short_name,
            icon: item.icon
          }))
        )
      );
    }
  }
);

export const fetchGetApps = createAsyncThunk(
  'appsManager/fetchGetApps',
  async (params, { dispatch, getState }) => {
    dispatch(appsManagerSlice.actions.setStatus('pending'));
    const { data } = await API.apps.getList();
    const state = getState();
    if (data.data && !data.error) {
      const apps: App[] = [];

      await asyncForEach(data.data, async (app: any) => {
        const { data: appData } = await API.apps.get({ appId: app.id });

        if (appData.data && !appData.error) {
          const appLocalization = {
            ...appData.data.localization,
            languages: appData.data.localization.languages.map((langItem: string) =>
              // @ts-ignore
              state.appManager.locales.find((locale: any) => locale.shortName === langItem)
            )
          };

          apps.push({
            id: appData.data.id,
            title: appData.data.title,
            sdkToken: appData.data.sdk_token,
            iosAppId: appData.data.ios_app_id,
            androidAppId: appData.data.android_app_id,
            settingAndroid: appData.data.setting_android,
            settingIos: appData.data.setting_ios,
            settings: appData.data.settings,
            share: appData.data.share,
            appLocalization,
            ownerId: appData.data.user_id,
            status: appData.data.status,
            userSubscriptionStatus: appData.data.user_subscription_status,
            userPlan: appData.data.user_plan,
            collaboratorRole: appData.data.collaboration_role
          });
        }
      });

      // const apps = data.data.map((app: any) => {
      //   const appLocalization = {
      //     ...app.localization,
      //     languages: app.localization.languages.map((langItem: string) =>
      //       // @ts-ignore
      //       state.appManager.locales.find((locale: any) => locale.shortName === langItem)
      //     )
      //   };

      //   return {
      //     id: app.id,
      //     title: app.title,
      //     sdkToken: app.sdk_token,
      //     iosAppId: app.ios_app_id,
      //     androidAppId: app.android_app_id,
      //     settingAndroid: app.setting_android,
      //     settingIos: app.setting_ios,
      //     settings: app.settings,
      //     share: app.share,
      //     appLocalization,
      //     ownerId: app.user_id
      //   };
      // });

      dispatch(appsManagerSlice.actions.initApps(apps));

      if (apps.length) {
        dispatch(appsManagerSlice.actions.selectApp(apps[0]));

        return apps[0].id;
      }
    }
    return '';
  }
);

export const fetchRemoveApp = createAsyncThunk(
  'appsManager/fetchRemoveApp',
  async (params: { id: string }, { dispatch, getState }) => {
    const { data } = await API.apps.remove({ id: params.id });
    const state = getState() as any;

    if (data.data && !data.error) {
      dispatch(appsManagerSlice.actions.removeApp(params.id));

      const leftApps = state.appManager.appsList.filter((item: any) => item.id !== params.id);

      dispatch(groupsSlice.actions.reset());

      if (leftApps.length) {
        dispatch(appsManagerSlice.actions.selectApp(leftApps[0]));
      } else {
        dispatch(appsManagerSlice.actions.reset());
      }

      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.SUCCESS,
          text: i18n.t('notification.apps.deleted')
        })
      );
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.ERROR,
          text: i18n.t('notification.apps.deleteError')
        })
      );
    }
  }
);

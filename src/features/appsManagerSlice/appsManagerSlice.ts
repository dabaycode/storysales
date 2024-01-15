import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { groupsSlice, informSlice, MessageTypes } from '@features';
import { AppPlan } from '@features/user/types';
import { RootState } from '@store';
import i18n from '../../i18n/i18n';
import {
  App,
  FormState,
  AppsState,
  LocaleType,
  AppSettings,
  SavingStatus,
  AppStatus,
  AppBase
} from './types';

const initialState: AppsState = {
  appsList: [],
  status: 'idle',
  isFirstUsing: false,
  savingStatus: 'saved',
  current: null,
  currentLocale: 'en',
  locales: []
};

export const appsManagerSlice = createSlice({
  name: 'appsManager',
  initialState,
  reducers: {
    reset: () => initialState,
    initApps: (state, action: PayloadAction<AppsState['appsList']>) => {
      state.appsList = action.payload;
      state.status = 'loaded';
    },
    initLocales: (state, action: PayloadAction<AppsState['locales']>) => {
      state.locales = action.payload;
    },
    addAppLocalization: (state, action: PayloadAction<LocaleType>) => {
      if (!state.current) {
        return;
      }

      if (
        !state.current.appLocalization.languages.find(
          (item: LocaleType) => item.shortName === action.payload.shortName
        )
      ) {
        state.current.appLocalization.languages = [
          ...state.current.appLocalization.languages,
          action.payload
        ];
      }
    },
    removeAppLocalization: (state, action: PayloadAction<string>) => {
      if (!state.current) {
        return;
      }

      const newLocales = state.current.appLocalization.languages.filter(
        (item: any) => item.shortName !== action.payload
      );

      if (action.payload === state.current.appLocalization.default) {
        state.current.appLocalization.default = newLocales[0].shortName;
      }

      state.current.appLocalization.languages = newLocales;
    },
    setDefaultLanguage: (state, action: PayloadAction<string>) => {
      if (!state.current) {
        return;
      }

      state.current.appLocalization.default = action.payload;
      state.currentLocale = action.payload;
    },
    setIsFirstUsing: (state, action: PayloadAction<boolean>) => {
      state.isFirstUsing = action.payload;
    },
    setCurrentLocale: (state, action: PayloadAction<string>) => {
      state.currentLocale = action.payload;
    },
    setSettings: (state, action: PayloadAction<AppSettings>) => {
      if (state.current) {
        state.current.settings = action.payload;
      }
    },
    setTitle: (state, action: PayloadAction<string>) => {
      if (state.current) {
        state.current.title = action.payload;
      }
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    setSavingStatus: (state, action: PayloadAction<SavingStatus>) => {
      state.savingStatus = action.payload;
    },
    selectApp: (state, action: PayloadAction<App>) => {
      state.current = action.payload;

      if (action.payload.appLocalization) {
        state.currentLocale = action.payload.appLocalization.default;
      }
    },
    createApp: (state, action: PayloadAction<App>) => {
      state.appsList = state.appsList.concat([
        {
          id: action.payload.id,
          title: action.payload.title,
          ownerId: action.payload.ownerId
        }
      ]);
    },
    updateApp: (state, action: PayloadAction<App>) => {
      state.current =
        state.current?.id === action.payload.id
          ? { ...state.current, ...action.payload }
          : state.current;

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
    const state = getState() as RootState;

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
          plan: appData.data.plan || AppPlan.FREE,
          priceId: appData.data.price_id,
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
      sdkToken?: string;
      iosAppId?: string;
      settings?: any;
      androidAppId?: string;
      settingAndroid?: any;
      settingIos?: any;
      share?: boolean;
      status?: AppStatus;
      noNotification?: boolean;
    },
    { dispatch, getState }
  ) => {
    dispatch(appsManagerSlice.actions.setSavingStatus('saving'));
    const state = getState() as RootState;
    const app = state.appManager.current;
    const { data } = await API.apps.update({ ...app, ...params });

    if (data.data && !data.error && app) {
      dispatch(
        appsManagerSlice.actions.updateApp({
          ...app,
          ...params
        })
      );

      if (params.id === state.appManager.current?.id && params.settings) {
        dispatch(
          appsManagerSlice.actions.setSettings({
            ...app.settings,
            ...params.settings
          })
        );
      }

      if (params.id === state.appManager.current?.id && params.title) {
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

export const fetchGetApp = createAsyncThunk(
  'appsManager/fetchGetApp',
  async (params: { appId: string }, { dispatch, getState }) => {
    const { data } = await API.apps.get(params);
    const state = getState() as RootState;

    if (data.data && !data.error) {
      const appLocalization = {
        ...data.data.localization,
        languages: data.data.localization.languages.map((langItem: string) =>
          state.appManager.locales?.find((locale: any) => locale.shortName === langItem)
        )
      };

      dispatch(
        appsManagerSlice.actions.selectApp({
          id: data.data.id,
          title: data.data.title,
          sdkToken: data.data.sdk_token,
          iosAppId: data.data.ios_app_id,
          androidAppId: data.data.android_app_id,
          settingAndroid: data.data.setting_android,
          settingIos: data.data.setting_ios,
          settings: data.data.settings,
          share: data.data.share,
          appLocalization,
          ownerId: data.data.user_id,
          status: data.data.status,
          userSubscriptionStatus: data.data.user_subscription_status,
          plan: data.data.plan || AppPlan.FREE,
          priceId: data.data.price_id,
          collaboratorRole: data.data.collaboration_role
        })
      );
    }
  }
);

export const fetchGetApps = createAsyncThunk(
  'appsManager/fetchGetApps',
  async (params, { dispatch, getState }) => {
    dispatch(appsManagerSlice.actions.setStatus('pending'));
    const { data } = await API.apps.getList();
    // const state = getState() as RootState;
    if (data.data && !data.error) {
      const apps: AppBase[] = data.data.map((app: any) => ({
        id: app.id,
        title: app.title,
        ownerId: app.user_id
      }));

      // await asyncForEach(data.data, async (app: any) => {
      //   const { data: appData } = await API.apps.get({ appId: app.id });

      //   if (appData.data && !appData.error) {
      //     const appLocalization = {
      //       ...appData.data.localization,
      //       languages: appData.data.localization.languages.map((langItem: string) =>
      //         state.appManager.locales?.find((locale: any) => locale.shortName === langItem)
      //       )
      //     };

      //     apps.push({
      //       id: appData.data.id,
      //       title: appData.data.title,
      //       sdkToken: appData.data.sdk_token,
      //       iosAppId: appData.data.ios_app_id,
      //       androidAppId: appData.data.android_app_id,
      //       settingAndroid: appData.data.setting_android,
      //       settingIos: appData.data.setting_ios,
      //       settings: appData.data.settings,
      //       share: appData.data.share,
      //       appLocalization,
      //       ownerId: appData.data.user_id,
      //       status: appData.data.status,
      //       userSubscriptionStatus: appData.data.user_subscription_status,
      //       plan: appData.data.plan || AppPlan.FREE,
      //       priceId: appData.data.price_id,
      //       collaboratorRole: appData.data.collaboration_role
      //     });
      //   }
      // });

      dispatch(appsManagerSlice.actions.initApps(apps));

      if (apps.length) {
        // dispatch(fetchGetApp({ appId: apps[0].id }));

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
    const state = getState() as RootState;

    if (data.data && !data.error) {
      dispatch(appsManagerSlice.actions.removeApp(params.id));

      const leftApps = state.appManager.appsList.filter((item: any) => item.id !== params.id);

      dispatch(groupsSlice.actions.reset());

      if (leftApps.length) {
        dispatch(fetchGetApp({ appId: leftApps[0].id }));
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

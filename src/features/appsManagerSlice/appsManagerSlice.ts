import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { informSlice } from '@features';
import { GoogleFont } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { AppDispatch, RootState } from '@store';
import { App, FormState, State } from './types';

const initialState: State = {
  appsList: [],
  status: 'idle',
  current: null,
  name: '',
  settings: {
    groupView: 'circle',
    fonts: []
  },
  sdkToken: '',
  locales: []
};

export const appsManagerSlice = createSlice({
  name: 'appsManager',
  initialState,
  reducers: {
    initApps: (state, action: PayloadAction<State['appsList']>) => {
      state.appsList = action.payload;
      state.status = 'loaded';
    },
    initLocales: (state, action: PayloadAction<State['locales']>) => {
      state.locales = action.payload;
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    selectApp: (state, action: PayloadAction<App>) => {
      state.current = action.payload.id;
      state.name = action.payload.name as string;
      state.sdkToken = action.payload.sdkToken as string;
      state.settings = action.payload.settings;
      state.iosAppId = action.payload.iosAppId as string;
      state.androidAppId = action.payload.androidAppId as string;
      state.settingAndroid = action.payload.settingAndroid;
      state.settingIos = action.payload.settingIos;
      state.share = action.payload.share;
    },
    createApp: (state, action: PayloadAction<App>) => {
      state.appsList = state.appsList.concat([action.payload]);

      state.status = 'loaded';
    },
    updateApp: (state, action: PayloadAction<App>) => {
      state.appsList = state.appsList.map((app) =>
        app.id === action.payload.id ? { ...app, ...action.payload } : app
      );
    },
    removeApp: (state, action: PayloadAction<string>) => {
      const findIndex = state.appsList.findIndex(({ id }) => id === action.payload);
      state.appsList.splice(findIndex, 1);
    }
  }
});

export const fetchCreateApp = createAsyncThunk(
  'appsManager/fetchCreateApp',
  async (form: FormState, { dispatch }) => {
    dispatch(appsManagerSlice.actions.setStatus('pending'));
    const { data } = await API.apps.create(form);

    if (data && !data.error) {
      dispatch(
        appsManagerSlice.actions.createApp({
          id: data.id,
          name: form.name,
          sdkToken: form.sdkToken,
          iosAppId: form.ios as string,
          androidAppId: form.android as string
        })
      );
    }
  }
);

export const fetchUpdateApp = createAsyncThunk(
  'appsManager/fetchUpdateApp',
  async (
    params: {
      id: string;
      title?: string;
      settings?: any;
      iosAppId?: string;
      androidAppId?: string;
      settingAndroid?: any;
      settingIos?: any;
      share?: boolean;
    },
    { dispatch }
  ) => {
    const { data } = await API.apps.update(params);

    if (data.data && !data.error) {
      if (params.title && params.settings) {
        dispatch(
          appsManagerSlice.actions.updateApp({
            id: params.id,
            name: params.title,
            settings: params.settings
          })
        );
      } else if (params.iosAppId) {
        dispatch(
          appsManagerSlice.actions.updateApp({
            id: params.id,
            iosAppId: params.iosAppId,
            settingIos: params.settingIos
          })
        );
      } else if (params.androidAppId) {
        dispatch(
          appsManagerSlice.actions.updateApp({
            id: params.id,
            androidAppId: params.androidAppId,
            settingAndroid: params.settingAndroid
          })
        );
      }

      dispatch(
        informSlice.actions.addMessage({
          type: 'success',
          text: 'The app has been updated.'
        })
      );
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: 'error',
          text: 'An error has occurred. The app has not been updated.'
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
  async (params, { dispatch }) => {
    dispatch(appsManagerSlice.actions.setStatus('pending'));
    const { data } = await API.apps.getList();

    if (data.data && !data.error) {
      dispatch(
        appsManagerSlice.actions.initApps(
          data.data.map((app: any) => ({
            id: app.id,
            name: app.title,
            sdkToken: app.sdk_token,
            iosAppId: app.ios_app_id,
            androidAppId: app.android_app_id,
            settingAndroid: app.setting_android,
            settingIos: app.setting_ios,
            settings: app.settings,
            share: app.share
          }))
        )
      );
    }
  }
);

export const fetchRemoveApp = createAsyncThunk(
  'appsManager/fetchRemoveApp',
  async (params: { id: string }, { dispatch }) => {
    const { data } = await API.apps.remove({ id: params.id });

    if (data.data && !data.error) {
      dispatch(appsManagerSlice.actions.removeApp(params.id));

      dispatch(
        informSlice.actions.addMessage({
          type: 'success',
          text: 'The app has been deleted.'
        })
      );
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: 'error',
          text: 'An error has occurred. The app has not been deleted.'
        })
      );
    }
  }
);

import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { App, FormState, State } from './types';

const initialState: State = {
  appsList: [],
  status: 'idle',
  current: null,
  name: '',
  sdkToken: ''
};

export const appsManagerSlice = createSlice({
  name: 'appsManager',
  initialState,
  reducers: {
    initApps: (state, action: PayloadAction<State['appsList']>) => {
      state.appsList = action.payload;
      // state.current = action.payload[0].id;
      // state.name = action.payload[0].name;
      state.status = 'loaded';
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    selectApp: (state, action: PayloadAction<App>) => {
      state.current = action.payload.id;
      state.name = action.payload.name;
      state.sdkToken = action.payload.sdkToken as string;
    },
    createApp: (state, action: PayloadAction<App>) => {
      state.appsList.push(action.payload);
      state.current = action.payload.id;
      state.name = action.payload.name;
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

    if (data.data && !data.error) {
      dispatch(
        appsManagerSlice.actions.createApp({
          id: data.id,
          name: form.name,
          sdkToken: data.sdk_token
        })
      );
    }
  }
);

export const fetchUpdateApp = createAsyncThunk(
  'appsManager/fetchUpdateApp',
  async (params: { id: string; title: string }, { dispatch }) => {
    dispatch(appsManagerSlice.actions.setStatus('pending'));
    const { data } = await API.apps.update(params);

    if (data.data && !data.error) {
      dispatch(
        appsManagerSlice.actions.updateApp({
          id: params.id,
          name: params.title
        })
      );
    }
  }
);

export const fetchGetApps = createAsyncThunk(
  'appsManager/fetchGetApps',
  async (params, { dispatch }) => {
    const { data } = await API.apps.getList();

    if (data.data && !data.error) {
      dispatch(
        appsManagerSlice.actions.initApps(
          data.data.map((app: any) => ({
            id: app.id,
            name: app.title,
            sdkToken: app.sdk_token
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
    }
  }
);

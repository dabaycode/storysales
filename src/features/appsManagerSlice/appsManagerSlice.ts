import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { App, FormState, State } from './types';

const initialState: State = {
  appsList: [],
  status: 'idle',
  current: null
};

export const appsManagerSlice = createSlice({
  name: 'appsManager',
  initialState,
  reducers: {
    initApps: (state, action: PayloadAction<State['appsList']>) => {
      state.appsList = action.payload;
      state.current = action.payload[0].id;
      state.status = 'loaded';
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    selectApp: (state, action: PayloadAction<App['id']>) => {
      state.current = action.payload;
    },
    createApp: (state, action: PayloadAction<App>) => {
      state.appsList.push(action.payload);
      state.current = action.payload.id;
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
          name: form.name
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
            name: app.title
          }))
        )
      );
    }
  }
);

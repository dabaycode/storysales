import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { App, FormState, State } from './types';

const initialState: State = {
  appsList: [],
  current: null
};

export const appsManagerSlice = createSlice({
  name: 'appsManager',
  initialState,
  reducers: {
    initApps: (state, action: PayloadAction<State['appsList']>) => {
      state.appsList = action.payload;
      state.current = action.payload[0].id;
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
    dispatch(
      appsManagerSlice.actions.createApp({
        id: Math.floor(Math.random() * (Math.floor(1000) - Math.ceil(50) + 1)) + Math.ceil(50),
        name: form.name
      })
    );
  }
);

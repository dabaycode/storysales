import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppShort, State } from './types';

const initialState: State = {
  appsList: [],
  appsListCurrent: null
};

export const appsManagerSlice = createSlice({
  name: 'appsManager',
  initialState,
  reducers: {
    initApps: (state, action: PayloadAction<State['appsList']>) => {
      state.appsList = action.payload;
      state.appsListCurrent = action.payload[0].id;
    },
    selectApp: (state, action: PayloadAction<AppShort['id']>) => {
      state.appsListCurrent = action.payload;
    }
  }
});

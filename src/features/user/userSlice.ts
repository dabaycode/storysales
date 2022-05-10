import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { State } from './types';

const initialState: State = {
  user: {
    name: null,
    email: null,
    isEmailConfirmed: false,
    locale: 'en'
  },
  uiLocales: [
    {
      id: 'en',
      name: 'English'
    },
    {
      id: 'ru',
      name: 'Russian'
    },
    {
      id: 'es',
      name: 'Spanish'
    }
  ]
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<State>) => {
      state = action.payload;
    },
    setName: (state, action: PayloadAction<string>) => {
      state.user.name = action.payload;
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.user.email = action.payload;
    },
    setEmailConfirmStatus: (state, action: PayloadAction<boolean>) => {
      state.user.isEmailConfirmed = action.payload;
    },
    setUserLocale: (state, action: PayloadAction<string>) => {
      state.user.locale = action.payload;
    }
  }
});

export const fetchUpdateUser = createAsyncThunk(
  'user/fetchUpdateUser',
  async (
    params: {
      name: string;
      email: string;
    },
    { dispatch }
  ) => {}
);

export default userSlice;

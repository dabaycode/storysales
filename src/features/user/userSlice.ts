import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { State } from './types';

const initialState: State = {
  user: {
    id: null,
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
    reset: () => initialState,
    init: (state, action: PayloadAction<State>) => {
      state = action.payload;
    },
    setUser: (state, action: PayloadAction<State['user']>) => {
      state.user = action.payload;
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

export const fetchInitUser = createAsyncThunk(
  'user/fetchInitUser',
  async (params, { dispatch, getState }) => {
    const { data } = await API.user.init();

    if (data?.data && !data.error) {
      const state: any = getState();

      dispatch(
        userSlice.actions.setUser({
          id: data.data.id,
          name: data.data.full_name,
          email: data.data.email,
          isEmailConfirmed: data.data.confirm,
          locale: state.user?.user?.locale ?? 'en'
        })
      );
    }
  }
);

export default userSlice;

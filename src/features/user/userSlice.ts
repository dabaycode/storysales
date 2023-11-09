import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { State, UserPlan, UserRole } from './types';

const initialState: State = {
  user: {
    id: null,
    name: null,
    email: null,
    isEmailConfirmed: false,
    locale: 'en',
    role: UserRole.MEMBER,
    plan: UserPlan.FREE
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
  ],
  status: 'idle'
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
      state.status = 'loaded';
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
    },
    setStatus: (state, action: PayloadAction<State['status']>) => {
      state.status = action.payload;
    }
  }
});

export const fetchInitUser = createAsyncThunk(
  'user/fetchInitUser',
  async (params, { dispatch, getState }) => {
    dispatch(userSlice.actions.setStatus('loading'));

    const { data } = await API.user.init();

    if (data) {
      const state: any = getState();

      dispatch(
        userSlice.actions.setUser({
          id: data.id,
          name: data.full_name,
          email: data.email,
          isEmailConfirmed: data.confirm,
          locale: state.user?.user?.locale ?? 'en',
          role: data.role ?? UserRole.MEMBER,
          plan: data.plan,
          subscriptionStatus: data.subscription_status,
          subscriptionId: data.subscription_id,
          trialStart: data.subscription_trial_start,
          trialEnd: data.subscription_trial_finish,
          subscriptionStart: data.subscription_start,
          subscriptionEnd: data.subscription_finish
        })
      );
    } else {
      dispatch(userSlice.actions.setStatus('loaded'));
    }
  }
);

export default userSlice;

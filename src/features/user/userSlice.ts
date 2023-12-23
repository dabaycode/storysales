import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { informSlice, MessageTypes } from '@features/inform';
import i18n from '../../i18n/i18n';
import { State, UserPlan, UserRole, UserSubscriptionStatus } from './types';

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

    if (data && data.plan) {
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
          subscriptionEnd: data.subscription_finish,
          isStartTrial: data.price_id === process.env.REACT_APP_STRIPE_DEFAULT_PRICE_ID
        })
      );
    } else {
      dispatch(userSlice.actions.setStatus('loaded'));
    }
  }
);

export const fetchUpdateSubscription = createAsyncThunk(
  'user/fetchUpdateSubscription',
  async (params: { priceId: string; plan: UserPlan }, { dispatch, getState }) => {
    const { data } = await API.subscription.updateSubscription({ priceId: params.priceId });

    if (
      (data && data.status === UserSubscriptionStatus.ACTIVE) ||
      data.status === UserSubscriptionStatus.TRIALING
    ) {
      const state: any = getState();

      dispatch(
        userSlice.actions.setUser({
          ...state.user.user,
          plan: params.plan,
          subscriptionStatus: data.status,
          subscriptionId: data.id,
          subscriptionStart: data.current_period_start,
          subscriptionEnd: data.current_period_end,
          trialStart: data.trial_start,
          trialEnd: data.trial_end
        })
      );

      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.SUCCESS,
          text: i18n.t('notification.subscription.updated')
        })
      );
    }
  }
);

export const fetchCancelSubscription = createAsyncThunk(
  'user/fetchCancelSubscription',
  async (params, { dispatch, getState }) => {
    const { data } = await API.subscription.cancelSubscription();

    if (data && data.status === UserSubscriptionStatus.CANCELED) {
      const state: any = getState();

      dispatch(
        userSlice.actions.setUser({
          ...state.user.user,
          plan: UserPlan.FREE,
          subscriptionStatus: UserSubscriptionStatus.CANCELED,
          subscriptionId: undefined,
          subscriptionStart: undefined,
          subscriptionEnd: undefined,
          trialStart: undefined,
          trialEnd: undefined
        })
      );

      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.SUCCESS,
          text: i18n.t('notification.subscription.canceled')
        })
      );
    }
  }
);

export default userSlice;

import { AppPlan } from '@features/user/types';

export interface Subscription {
  id: string;
  currency: string;
  currentPeriodEnd: number;
  currentPeriodStart: number;
  trialEnd?: number;
  status: string;
  subscriptionItemId?: string;
  cancelAtPeriodEnd: boolean;
  canceledAt: number;
  appId: string;
  appTitle: string;
  billingCycleAnchor: number;
  lastPaymentTotal?: number;
  coupon?: {
    duration: string;
    valid: boolean;
    durationInMonths: number;
  };
  defaultPaymentMethod?: {
    type: string;
    brand?: string;
    last4?: string;
  };
  plan?: {
    id: string;
    amount: number;
    interval: string;
    currency: string;
    name?: AppPlan;
    description?: string;
  };
}

export interface SubscriptionsState {
  subscriptions: Subscription[];
  currentSubscription: Subscription | null;
  currentSubscriptionStatus: 'idle' | 'loading' | 'loaded';
  status: 'idle' | 'loading' | 'loaded';
}

type uiLocale = {
  id: string;
  name: string;
};

export enum UserRole {
  ADMIN = 'admin',
  MEMBER = 'member'
}

export enum UserPlan {
  FREE = 'Free',
  INDIE = 'Indie',
  STARTUP = 'Startup',
  BUSINESS = 'Business'
}

export enum UserSubscriptionStatus {
  ACTIVE = 'active',
  CANCELED = 'canceled',
  PAST_DUE = 'past_due',
  UNPAID = 'unpaid',
  TRIALING = 'trialing',
  INCOMPLETE = 'incomplete',
  INCOMPLETE_EXPIRED = 'incomplete_expired'
}

export interface State {
  uiLocales: uiLocale[];
  user: {
    id: string | null;
    name: string | null;
    email: string | null;
    isEmailConfirmed: boolean;
    locale: string;
    role: UserRole;
    plan: UserPlan;
    subscriptionStatus?: UserSubscriptionStatus;
    subscriptionId?: string;
    trialStart?: number;
    trialEnd?: number;
    subscriptionStart?: number;
    subscriptionEnd?: number;
    isStartTrial?: boolean;
  };
  status: 'idle' | 'loading' | 'loaded';
}

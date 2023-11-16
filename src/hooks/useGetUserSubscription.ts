import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { UserPlan, UserRole, UserSubscriptionStatus } from '@features/user/types';

export const useGetUserSubscription = () => {
  const user = useSelector((store: RootState) => store.user.user);

  if (user.id && user.plan) {
    return {
      plan: user.role === UserRole.ADMIN ? UserPlan.BUSINESS : user.plan,
      isTrialing: user.subscriptionStatus === UserSubscriptionStatus.TRIALING && user.isStartTrial,
      trialLeft: user.trialEnd ? (user.trialEnd * 1000 - Date.now()) / 1000 : 0,
      subscriptionLeft: user.subscriptionEnd
        ? (user.subscriptionEnd * 1000 - Date.now()) / 1000
        : 0,
      isSubscribed:
        (user.plan !== UserPlan.FREE &&
          !user.isStartTrial &&
          (user.subscriptionStatus === UserSubscriptionStatus.TRIALING ||
            user.subscriptionStatus === UserSubscriptionStatus.ACTIVE)) ||
        user.role === UserRole.ADMIN
    };
  }

  return {
    plan: UserPlan.FREE,
    trialLeft: 0,
    subscriptionLeft: 0,
    isTrialing: false,
    isSubscribed: false
  };
};

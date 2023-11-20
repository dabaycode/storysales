import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { UserPlan, UserRole, UserSubscriptionStatus } from '@features/user/types';

export const useGetUserSubscription = () => {
  const user = useSelector((store: RootState) => store.user.user);

  if (user.id && user.plan) {
    const trialLeft = user.trialEnd ? (user.trialEnd * 1000 - Date.now()) / 1000 : 0;
    const subscriptionLeft = user.subscriptionEnd
      ? (user.subscriptionEnd * 1000 - Date.now()) / 1000
      : 0;

    let userPlan = user.plan;

    const isTrialExpired = trialLeft <= 0;
    const isSubscriptionExpired = subscriptionLeft <= 0;

    if (
      (user.subscriptionStatus === UserSubscriptionStatus.TRIALING && isTrialExpired) ||
      (user.subscriptionStatus === UserSubscriptionStatus.ACTIVE && isSubscriptionExpired)
    ) {
      userPlan = UserPlan.FREE;
    } else if (user.role === UserRole.ADMIN) {
      userPlan = UserPlan.BUSINESS;
    }

    return {
      plan: userPlan,
      isTrialing: user.subscriptionStatus === UserSubscriptionStatus.TRIALING && user.isStartTrial,
      trialLeft,
      subscriptionLeft,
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

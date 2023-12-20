import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { UserPlan, UserRole, UserSubscriptionStatus } from '@features/user/types';
import { App } from '@features';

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

    const isUnpaid =
      user.subscriptionStatus === UserSubscriptionStatus.INCOMPLETE ||
      user.subscriptionStatus === UserSubscriptionStatus.UNPAID ||
      user.subscriptionStatus === UserSubscriptionStatus.INCOMPLETE_EXPIRED;

    if (
      (user.subscriptionStatus === UserSubscriptionStatus.TRIALING && isTrialExpired) ||
      (user.subscriptionStatus === UserSubscriptionStatus.ACTIVE && isSubscriptionExpired) ||
      isUnpaid
    ) {
      userPlan = UserPlan.FREE;
    } else if (user.role === UserRole.ADMIN) {
      userPlan = UserPlan.BUSINESS;
    }

    return {
      userId: user.id,
      plan: userPlan,
      isTrialing: user.subscriptionStatus === UserSubscriptionStatus.TRIALING && user.isStartTrial,
      trialLeft,
      subscriptionLeft,
      isUnpaid,
      isSubscribed:
        (user.plan !== UserPlan.FREE &&
          !user.isStartTrial &&
          (user.subscriptionStatus === UserSubscriptionStatus.TRIALING ||
            user.subscriptionStatus === UserSubscriptionStatus.ACTIVE)) ||
        user.role === UserRole.ADMIN,
      isLoaded: true
    };
  }

  return {
    userId: '',
    plan: UserPlan.FREE,
    trialLeft: 0,
    subscriptionLeft: 0,
    isTrialing: false,
    isSubscribed: false,
    isUnpaid: false,
    isLoaded: false
  };
};

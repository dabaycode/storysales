import { App } from '@features/appsManagerSlice';
import { useGetUserSubscription } from '@hooks';
import { UserPlan, UserSubscriptionStatus } from '../types';

export const useGetUserPlanByApp = (app?: App) => {
  const userSubcription = useGetUserSubscription();

  let plan = UserPlan.FREE;

  if (
    app &&
    app.ownerId &&
    app.ownerId !== userSubcription.userId &&
    (app.userSubscriptionStatus === UserSubscriptionStatus.ACTIVE ||
      app.userSubscriptionStatus === UserSubscriptionStatus.TRIALING)
  ) {
    plan = app.userPlan;
  } else if (!app || app.ownerId === userSubcription.userId) {
    plan = userSubcription.plan;
  }

  return plan;
};

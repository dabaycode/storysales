import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';
import { AppPlan } from '../types';

export const useGetAccessByFeature = ({ feature }: { feature: AppFeatures }) => {
  const subscription = useGetUserSubscription();

  let plan = subscription.plan;

  if (plan === 'Startup') {
    plan = AppPlan.STARTUP;
  } else if (plan === 'Indie') {
    plan = AppPlan.INDIE;
  } else if (plan === 'Business') {
    plan = AppPlan.BUSINESS;
  }

  if (AccesibleFeaturesByPlan[plan as AppPlan][feature]) {
    return true;
  }

  return false;
};

import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';

export const useGetAccessByFeature = ({ feature }: { feature: AppFeatures }) => {
  const subscription = useGetUserSubscription();

  if (AccesibleFeaturesByPlan[subscription.plan][feature]) {
    return true;
  }

  return false;
};

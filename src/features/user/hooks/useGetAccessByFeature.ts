import React from 'react';
import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';

export const useGetAccessByFeature = (feature: AppFeatures) => {
  const userSubcription = useGetUserSubscription();

  const plan = userSubcription.plan;

  if (AccesibleFeaturesByPlan[plan][feature]) {
    return true;
  }

  return false;
};

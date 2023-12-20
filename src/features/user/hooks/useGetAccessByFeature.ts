import React from 'react';
import { App } from '@features/appsManagerSlice';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';
import { useGetUserPlanByApp } from './useGetUserPlanByApp';

export const useGetAccessByFeature = ({ feature, app }: { feature: AppFeatures; app?: App }) => {
  const plan = useGetUserPlanByApp(app);

  if (AccesibleFeaturesByPlan[plan][feature]) {
    return true;
  }

  return false;
};

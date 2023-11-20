import React from 'react';
import { useHistory } from 'react-router-dom';
import { MessageTypes, informSlice } from '@features/inform';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@store';
import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';

export const useGetActionByAccess = () => {
  const userSubcription = useGetUserSubscription();
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  return (feature: AppFeatures, action: (params?: any) => void) => {
    const plan = userSubcription.plan;

    if (AccesibleFeaturesByPlan[plan][feature]) {
      action();
    } else if (userSubcription.isTrialing && userSubcription.trialLeft <= 0) {
      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.NEED_ACTION,
          text: t('notification.subscription.needAction'),
          action: {
            text: t('plans.upgrade'),
            link: '/account/plans',
            icon: 'upgrade-arrow'
          }
        })
      );
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.DONT_HAVE_ACCESS,
          text: t('notification.subscription.dontHaveAccess'),
          action: {
            text: t('plans.upgrade'),
            link: '/account/plans',
            icon: 'upgrade-arrow'
          }
        })
      );
    }
  };
};

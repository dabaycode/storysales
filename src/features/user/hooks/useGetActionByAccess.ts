import React from 'react';
import { useHistory } from 'react-router-dom';
import { MessageTypes, informSlice } from '@features/inform';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@store';
import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';

export const useGetActionByAccess = () => {
  const userSubcription = useGetUserSubscription();
  const history = useHistory();
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  return (feature: AppFeatures, action: (params?: any) => void) => {
    const plan = userSubcription.plan;

    if (AccesibleFeaturesByPlan[plan][feature]) {
      action();
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.DONT_HAVE_ACCESS,
          text: t('notification.subscription.dontHaveAccess'),
          action: {
            text: t('plans.upgrade'),
            onClick: () => {
              history.push('/account/plans');
            },
            icon: 'upgrade-arrow'
          }
        })
      );
    }
  };
};

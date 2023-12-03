import React from 'react';
import { useHistory } from 'react-router-dom';
import { useAppDispatch } from '@store';
import { MessageTypes, informSlice } from '@features/inform';
import { useTranslation } from 'react-i18next';
import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';

export const useRedirectByAccess = (feature: AppFeatures, redirectLink?: string) => {
  const userSubcription = useGetUserSubscription();
  const history = useHistory();
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const plan = userSubcription.plan;

  if (!AccesibleFeaturesByPlan[plan][feature]) {
    if (redirectLink) {
      history.push(redirectLink);
    } else {
      history.goBack();
    }

    if (userSubcription.isTrialing && userSubcription.trialLeft <= 0) {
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
  }
};

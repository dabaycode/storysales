import { MessageTypes, informSlice } from '@features/inform';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@store';
import { useCallback } from 'react';
import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';

export const useGetActionByAccess = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const userSubcription = useGetUserSubscription();

  const isAppOwner = userSubcription.isAppOwner;

  return useCallback(
    (feature: AppFeatures, action: (params?: any) => void) => {
      if (AccesibleFeaturesByPlan[userSubcription.plan][feature]) {
        action();
      } else if (userSubcription.isTrialing && userSubcription.trialLeft <= 0) {
        dispatch(
          informSlice.actions.addMessage({
            type: MessageTypes.NEED_ACTION,
            text: t('notification.subscription.needAction'),
            action: isAppOwner
              ? {
                text: t('plans.upgrade'),
                link: '/account/plans',
                icon: 'upgrade-arrow'
              }
              : undefined
          })
        );
      } else {
        dispatch(
          informSlice.actions.addMessage({
            type: MessageTypes.DONT_HAVE_ACCESS,
            text: isAppOwner
              ? t('notification.subscription.dontHaveAccess')
              : t('notification.subscription.dontHaveAccessCollaborator'),
            action: isAppOwner
              ? {
                text: t('plans.upgrade'),
                link: '/account/plans',
                icon: 'upgrade-arrow'
              }
              : undefined
          })
        );
      }
    },
    [userSubcription, dispatch, t]
  );
};

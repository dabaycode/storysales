import { MessageTypes, informSlice } from '@features/inform';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@store';
import { App } from '@features/appsManagerSlice';
import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';
import { useGetUserPlanByApp } from './useGetUserPlanByApp';

export const useGetActionByAccess = (app?: App) => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const userSubcription = useGetUserSubscription();
  const plan = useGetUserPlanByApp(app);

  const isAppOwner = app && (app.ownerId === userSubcription.userId || !app.ownerId);

  return (feature: AppFeatures, action: (params?: any) => void) => {
    if (AccesibleFeaturesByPlan[plan][feature]) {
      action();
    } else if (userSubcription.isTrialing && userSubcription.trialLeft <= 0) {
      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.NEED_ACTION,
          text: t('notification.subscription.needAction'),
          action:
            !app || isAppOwner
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
          text:
            !app || isAppOwner
              ? t('notification.subscription.dontHaveAccess')
              : t('notification.subscription.dontHaveAccessCollaborator'),
          action:
            !app || isAppOwner
              ? {
                text: t('plans.upgrade'),
                link: '/account/plans',
                icon: 'upgrade-arrow'
              }
              : undefined
        })
      );
    }
  };
};

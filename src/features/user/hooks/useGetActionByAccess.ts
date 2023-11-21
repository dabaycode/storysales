import { MessageTypes, informSlice } from '@features/inform';
import { useTranslation } from 'react-i18next';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { useGetUserSubscription } from '@hooks';
import { AccesibleFeaturesByPlan, AppFeatures } from '../consts';

export const useGetActionByAccess = () => {
  const userSubcription = useGetUserSubscription();
  const dispatch = useAppDispatch();
  const user = useSelector((state: RootState) => state.user.user);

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
    } else if (userSubcription.isUnpaid) {
      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.NEED_ACTION,
          text: t('notification.subscription.billingIssue'),
          action: {
            text: t('user.updatePaymentMethod'),
            link: `${process.env.REACT_APP_STRIPE_BILLING_LINK}?prefilled_email=${user.email}`,
            isExternal: true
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

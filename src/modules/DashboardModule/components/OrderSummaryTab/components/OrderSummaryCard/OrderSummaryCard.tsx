import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { App, AppBase } from '@features';
import './OrderSummaryCard.scss';
import { useAppDispatch } from '@store';
import { productsSlice } from '@features/products/productsSlice';
import { FreshActionOutput } from '@components/_fresh';
import { useGetUserSubscription } from '@hooks';
import { AppSubscriptionCard } from './components';

const b = block('OrderSummaryCard');

interface OrderSummaryCardProps {
  apps: AppBase[];
}

export const OrderSummaryCard: React.FC<OrderSummaryCardProps> = ({ apps }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const userSubcription = useGetUserSubscription();

  return (
    <div className={b()}>
      <div className={b('header')}>
        <div className={b('headerLeft')}>
          <p className={b('title')}>{t('dashboard.billing.total')}</p>
          <p className={b('nextPayment')}>{t('dashboard.billing.nextPaymentIs')}</p>
        </div>
        <div className={b('headerRight')}>
          <p className={b('cost')}>10$</p>
        </div>
      </div>
      {apps.length > 0 && (
        <div className={b('pricing')}>
          <p className={b('title')}>{t('dashboard.billing.pricing')}</p>
          <div className={b('pricingApps')}>
            {/* {apps.map((app: AppBase) => (
              <AppSubscriptionCard app={app} key={app.id} />
            ))} */}
          </div>
        </div>
      )}
      <div className={b('subscription')}>
        <p className={b('title')}>{t('dashboard.billing.subscriptions')}</p>
        <FreshActionOutput
          action={() => {
            dispatch(productsSlice.actions.setPlansModalType('update'));
          }}
          actionText={t('dashboard.billing.change')}
          description={t('dashboard.billing.billedMonthly')}
          theme="transparent"
          value={`${userSubcription.plan}`}
        />
      </div>
    </div>
  );
};

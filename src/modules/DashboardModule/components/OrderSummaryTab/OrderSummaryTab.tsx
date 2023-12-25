import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { App } from '@features';
import Skeleton from 'react-loading-skeleton';
import { AppOrderCard, OrderSummaryCard } from './components';
import './OrderSummaryTab.scss';

const b = block('OrderSummaryTab');

interface OrderSummaryTabProps {
  appId: string;
}

export const OrderSummaryTab: React.FC<OrderSummaryTabProps> = ({ appId }) => {
  const { t } = useTranslation();

  const user = useSelector((state: RootState) => state.user.user);
  const apps = useSelector((state: RootState) => state.appManager.appsList);
  const currentApp = apps.find((item: any) => item.id === appId);
  const ownedApps = apps.filter((app: App) => app.ownerId === user.id && app.id !== appId);

  return (
    <div className={b()}>
      <div className={b('col')}>
        <div className={b('header')}>
          <p className={b('title')}>{t('dashboard.billing.addToBilling')}</p>
          <p className={b('desc')}>{t('dashboard.billing.addToBillingDesc')}</p>
        </div>

        <div className={b('cards')}>
          {currentApp && currentApp.ownerId === user.id ? (
            <AppOrderCard app={currentApp} />
          ) : (
            <Skeleton
              height={218}
              style={{
                borderRadius: 12
              }}
              width="100%"
            />
          )}
        </div>
      </div>
      <div className={b('col')}>
        <div className={b('headerRight')}>
          <p className={b('titleRight')}>{t('dashboard.billing.orderSummary')}</p>
          {currentApp && currentApp.ownerId === user.id && (
            <a className={b('applyLink')}>{t('dashboard.billing.applyCoupon')}</a>
          )}
        </div>

        {currentApp && currentApp.ownerId === user.id ? (
          <OrderSummaryCard apps={ownedApps} />
        ) : (
          <Skeleton
            height={277}
            style={{
              borderRadius: 12
            }}
            width="100%"
          />
        )}
      </div>
    </div>
  );
};

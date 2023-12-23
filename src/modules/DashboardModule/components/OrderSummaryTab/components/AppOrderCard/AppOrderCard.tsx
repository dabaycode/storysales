import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@store';
import { App, AppStatus, fetchUpdateApp } from '@features';
import { FreshButton } from '@components/_fresh';
import './AppOrderCard.scss';

const b = block('AppOrderCard');

interface AppOrderCardProps {
  app: App;
}

export const AppOrderCard: React.FC<AppOrderCardProps> = ({ app }) => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const toogleAppStatus = () => {
    dispatch(
      fetchUpdateApp({
        id: app.id,
        status: app.status === AppStatus.INACTIVE ? AppStatus.ACTIVE : AppStatus.INACTIVE
      })
    );
  };

  return (
    <div className={b()}>
      <div className={b('titleContainer')}>
        <p className={b('title')}>{app.title}</p>
        {app.status === AppStatus.ACTIVE && (
          <span className={b('activeLabel')}>{t('dashboard.billing.active')}</span>
        )}
      </div>

      <p className={b('price')}>10$ / {t('plans.month')}</p>
      <p className={b('priceDesc')}>{t('plans.priceForAnnual')}</p>
      <FreshButton
        className={b('button')}
        color={app.status === AppStatus.INACTIVE ? 'pink' : 'grey'}
        size="md"
        text={
          app.status === AppStatus.INACTIVE
            ? t('dashboard.billing.addToBilling')
            : t('dashboard.billing.removeFromBilling')
        }
        onClick={toogleAppStatus}
      />
    </div>
  );
};

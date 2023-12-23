import React from 'react';
import { App, AppStatus, fetchUpdateApp } from '@features';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import './AppSubscriptionCard.scss';
import { useAppDispatch } from '@store';
import { FreshSwitchControl } from '@components/_fresh';

interface AppSubscriptionCardProps {
  app: App;
}

const b = block('AppSubscriptionCard');

export const AppSubscriptionCard: React.FC<AppSubscriptionCardProps> = ({ app }) => {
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
      <div className={b('col')}>
        <p className={b('title')}>{app.title}</p>
        <p className={b('price')}>10$ / {t('dashboard.billing.month')}</p>
      </div>
      <div className={b('col')}>
        <FreshSwitchControl
          isChecked={app.status === AppStatus.ACTIVE}
          onToggle={toogleAppStatus}
        />
      </div>
    </div>
  );
};

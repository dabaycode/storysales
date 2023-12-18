import React from 'react';
import { App } from '@features';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import './AppSubscriptionCard.scss';
import { FreshSwitchControl } from '@components/_fresh';

interface AppSubscriptionCardProps {
  app: App;
}

const b = block('AppSubscriptionCard');

export const AppSubscriptionCard: React.FC<AppSubscriptionCardProps> = ({ app }) => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <div className={b('col')}>
        <p className={b('title')}>{app.title}</p>
        <p className={b('price')}>39$ / {t('dashboard.billing.month')}</p>
      </div>
      <div className={b('col')}>
        <FreshSwitchControl isChecked={false} onToggle={() => { }} />
      </div>
    </div>
  );
};

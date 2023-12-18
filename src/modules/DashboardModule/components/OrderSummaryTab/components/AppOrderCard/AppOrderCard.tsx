import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { App } from '@features';
import './AppOrderCard.scss';
import { FreshButton } from '@components/_fresh';

const b = block('AppOrderCard');

interface AppOrderCardProps {
  app: App;
}

export const AppOrderCard: React.FC<AppOrderCardProps> = ({ app }) => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <p className={b('title')}>{app.title}</p>
      <p className={b('price')}>10$ / {t('plans.month')}</p>
      <p className={b('priceDesc')}>{t('plans.priceForAnnual')}</p>
      <FreshButton className={b('button')} size="md" text={t('dashboard.billing.addToBilling')} />
    </div>
  );
};

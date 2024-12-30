import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import './UsageTab.scss';

const b = block('UsageTab');

export const UsageTab: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <div className={b('header')}>
        <p className={b('title')}>{t('dashboard.usage.title')}</p>
        <p className={b('desc')}>{t('dashboard.usage.monthlyActiveUsers')}</p>
      </div>
    </div>
  );
};

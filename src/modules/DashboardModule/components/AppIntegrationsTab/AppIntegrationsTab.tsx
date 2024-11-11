import React from 'react';
import block from 'bem-cn';
import './AppIntegrationsTab.scss';
import { useTranslation } from 'react-i18next';

const b = block('AppIntegrationsTab');

export const AppIntegrationsTab: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <div className={b('col')}>
        <div className={b('header')}>
          <p className={b('title')}>{t('dashboard.integrations.title')}</p>
        </div>
      </div>
    </div>
  );
};

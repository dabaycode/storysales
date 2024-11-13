import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import block from 'bem-cn';
import { IconGoogle } from '@components';
import { AppIntegrationModal, AppIntegrationsCard } from './components';
import './AppIntegrationsTab.scss';

const b = block('AppIntegrationsTab');

export const AppIntegrationsTab: React.FC = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className={b()}>
        <div className={b('col')}>
          <div className={b('header')}>
            <p className={b('title')}>{t('dashboard.integrations.title')}</p>
          </div>
          <div className={b('cards')}>
            <AppIntegrationsCard
              icon={<IconGoogle className={b('icon')} />}
              isActive={false}
              title="Google Analytics"
              type="google"
              onActivate={() => {
                setIsModalOpen(true);
              }}
              onConfigure={() => { }}
            />
          </div>
        </div>
      </div>
      <AppIntegrationModal
        isOpen={isModalOpen}
        title="Google Analytics"
        onClose={() => {
          setIsModalOpen(false);
        }}
      />
    </>
  );
};

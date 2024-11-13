import React from 'react';
import { useTranslation } from 'react-i18next';
import block from 'bem-cn';
import { FreshButton, FreshInput, FreshModal, FreshModalTitle } from '@components/_fresh';
import './AppIntegrationModal.scss';

interface AppIntegrationModalProps {
  title: string;
  isOpen: boolean;
  onClose(): void;
}

const b = block('AppIntegrationModal');

export const AppIntegrationModal: React.FC<AppIntegrationModalProps> = ({
  title,
  isOpen,
  onClose
}) => {
  const { t } = useTranslation();

  const [trackId, setTrackId] = React.useState('');

  return (
    <FreshModal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <FreshModalTitle>{title}</FreshModalTitle>
        <FreshInput
          className={b('input')}
          fieldName="trackId"
          placeholder={t('dashboard.integrations.trackIdPlaceholder')}
          type="text"
          value={trackId}
          onChange={({ value }) => setTrackId(value)}
        />
        <div className={b('description')}>☀ {t('dashboard.integrations.GADescription')}</div>
        <FreshButton disabled={!trackId} text={t('dashboard.integrations.save')} />
      </div>
    </FreshModal>
  );
};

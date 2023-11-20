import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { FreshModal, FreshModalTitle, FreshButton } from '@components/_fresh';

import './WidgetsDeleteModal.scss';

interface WidgetsDeleteModalProps {
  isOpen: boolean;
  onClose(): void;
  handleDeleteWidgets(): void;
}

export const WidgetsDeleteModal: React.FC<WidgetsDeleteModalProps> = (props) => {
  const { isOpen, onClose, handleDeleteWidgets } = props;

  const b = block('WidgetsDeleteModal');
  const { t } = useTranslation();

  return (
    <FreshModal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <FreshModalTitle centered>{t('dashboard.modals.deleteWidgets.title')}</FreshModalTitle>

        <section className={b('btnContaier')}>
          <FreshButton
            color="grey"
            text={t('dashboard.modals.deleteWidgets.delete')}
            onClick={onClose}
          />
          <FreshButton
            color="black"
            text={t('dashboard.modals.deleteWidgets.upgrade')}
            onClick={handleDeleteWidgets}
          />
        </section>
      </div>
    </FreshModal>
  );
};

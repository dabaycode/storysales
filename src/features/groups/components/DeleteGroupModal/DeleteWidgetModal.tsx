import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { FreshModal, FreshModalTitle, FreshButton } from '@components/_fresh';

import './DeleteGroupModal.scss';

interface DeleteWidgetModalProps {
  isOpen: boolean;
  onClose(): void;
  image: string;
  title: string;
  handleDeleteWidget(): void;
}

export const DeleteWidgetModal: React.FC<DeleteWidgetModalProps> = (props) => {
  const { isOpen, onClose, handleDeleteWidget, image, title } = props;

  const b = block('DeleteGroupModal');
  const { t } = useTranslation();

  return (
    <FreshModal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <FreshModalTitle centered>
          {t('dashboard.modals.deleteWidget.title')} {title}?
        </FreshModalTitle>

        <section className={b('content')}>
          <img className={b('img', { squared: true })} src={image} />
        </section>

        <section className={b('btnContaier')}>
          <FreshButton
            color="grey"
            text={t('dashboard.modals.deleteWidget.cancel')}
            onClick={onClose}
          />
          <FreshButton
            color="black"
            text={t('dashboard.modals.deleteWidget.delete')}
            onClick={handleDeleteWidget}
          />
        </section>
      </div>
    </FreshModal>
  );
};

import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { FreshModal, FreshModalTitle, FreshButton } from '@components/_fresh';

import './SaveChangesModal.scss';

const b = block('SaveChangesModal');

interface Props {
  isOpen: boolean;
  onClose(): void;
  handlRejectChanges(): void;
  handleSaveChanges(): void;
}

const SaveChangesModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose, handleSaveChanges, handlRejectChanges } = props;

  const { t } = useTranslation();

  return (
    <FreshModal isOpen={isOpen} size="lg" template="dark" onClose={onClose}>
      <FreshModalTitle>{t('editor.saveChangesModal.question')}</FreshModalTitle>
      <div className={b('btnContainer')}>
        <FreshButton
          className={b('btn')}
          color="white"
          text={t('form.no')}
          onClick={handlRejectChanges}
        />
        <FreshButton className={b('btn')} text={t('form.yes')} onClick={handleSaveChanges} />
      </div>
    </FreshModal>
  );
};

export default SaveChangesModal;

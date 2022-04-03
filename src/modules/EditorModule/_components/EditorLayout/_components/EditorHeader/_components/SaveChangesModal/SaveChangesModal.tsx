import React from 'react';
import block from 'bem-cn';
import { FreshModal, FreshModalTitle, FreshButton } from '@components/fresh';
import { Modal, ModalTitle } from '@components';
import { Button } from '@custom';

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

  return (
    <FreshModal isOpen={isOpen} size="lg" template="dark" onClose={onClose}>
      <FreshModalTitle>Do you want to save your changes?</FreshModalTitle>
      <div className={b('btnContainer')}>
        <FreshButton className={b('btn')} color="white" text="No" onClick={handlRejectChanges} />
        <FreshButton className={b('btn')} text="Yes" onClick={handleSaveChanges} />
      </div>
    </FreshModal>
  );
};

export default SaveChangesModal;

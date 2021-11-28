import React from 'react';
import block from 'bem-cn';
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
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <ModalTitle centered>Do you want to save your changes?</ModalTitle>

        <div className={b('btnContainer')}>
          <Button block color="black" text="No" onClick={handlRejectChanges} />
          <Button block text="Yes" onClick={handleSaveChanges} />
        </div>
      </div>
    </Modal>
  );
};

export default SaveChangesModal;

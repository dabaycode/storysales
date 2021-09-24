import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { Button } from '@custom';
import { Modal, ModalTitle } from '@components';

import './DeleteAppModal.scss';

interface Props {
  isOpen: boolean;
  onClose(): void;
  title: string;
  handleDeleteApp(): void;
}

export const DeleteAppModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose, handleDeleteApp, title } = props;

  const b = block('DeleteGroupModal');

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <ModalTitle centered>Are you sure to delete this app?</ModalTitle>

        <section className={b('content')}>
          <p className={b('title')}>{title}</p>
        </section>

        <Button block text="Delete" onClick={handleDeleteApp} />
      </div>
    </Modal>
  );
};

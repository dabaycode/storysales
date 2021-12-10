import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { Button } from '@custom';
import { Modal, ModalTitle } from '@components';
import { FreshModal, FreshModalTitle, FreshButton } from '@components/fresh';

import './DeleteAppModal.scss';

interface Props {
  isOpen: boolean;
  onClose(): void;
  title: string;
  handleDeleteApp(): void;
}

export const DeleteAppModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose, handleDeleteApp, title } = props;

  const b = block('DeleteAppModal');

  return (
    <FreshModal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <FreshModalTitle>Delete {title}?</FreshModalTitle>

        <section className={b('btnContaier')}>
          <FreshButton color="grey" text="Cancel" onClick={onClose} />
          <FreshButton color="black" text="Delete app" onClick={handleDeleteApp} />
        </section>
      </div>
    </FreshModal>
  );
};

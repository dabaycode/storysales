import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { Button } from '@custom';
import { Modal, ModalTitle } from '@components';
import { FreshModal, FreshModalTitle, FreshButton } from '@components/fresh';

import './DeleteGroupModal.scss';

interface Props {
  isOpen: boolean;
  onClose(): void;
  image: string;
  title: string;
  handleDeleteGroup(): void;
}

export const DeleteGroupModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose, handleDeleteGroup, image, title } = props;

  const b = block('DeleteGroupModal');

  return (
    <FreshModal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <FreshModalTitle centered>Delete {title}?</FreshModalTitle>

        <section className={b('content')}>
          <img className={b('img')} src={image} />
        </section>

        <section className={b('btnContaier')}>
          <FreshButton color="grey" text="Cancel" onClick={onClose} />
          <FreshButton color="black" text="Delete group" onClick={handleDeleteGroup} />
        </section>
      </div>
    </FreshModal>
  );
};

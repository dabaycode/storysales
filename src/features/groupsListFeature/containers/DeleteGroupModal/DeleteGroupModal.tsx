import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { Button } from '@custom';
import { Modal, ModalTitle } from '@components';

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
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <ModalTitle centered>Are you sure to delete this group?</ModalTitle>

        <section className={b('content')}>
          <img className={b('img')} src={image} />
          <p className={b('title')}>{title}</p>
        </section>

        <Button block text="Delete" onClick={handleDeleteGroup} />
      </div>
    </Modal>
  );
};

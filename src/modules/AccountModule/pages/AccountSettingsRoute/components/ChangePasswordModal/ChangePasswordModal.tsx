import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { NewPasswordForm } from '@forms';
import { Button } from '@custom';
import { Modal, ModalTitle } from '@components';

import './ChangePasswordModal.scss';

interface Props {
  isOpen: boolean;
  onClose(): void;
  handleSubmitNewPasswordForm(data: any): void;
}

export const ChangePasswordModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose, handleSubmitNewPasswordForm } = props;

  const b = block('DeleteGroupModal');

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <ModalTitle centered>Check your email and enter the code</ModalTitle>

        <NewPasswordForm onSubmit={handleSubmitNewPasswordForm} />
      </div>
    </Modal>
  );
};

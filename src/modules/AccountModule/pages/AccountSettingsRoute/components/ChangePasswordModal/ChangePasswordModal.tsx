import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { NewPasswordForm } from '@forms';
import { Button } from '@custom';
import { Modal, ModalTitle } from '@components';
import { FreshModal, FreshModalTitle } from '@components/fresh';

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
    <FreshModal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <FreshModalTitle centered>Check your email and enter the code</FreshModalTitle>

        <NewPasswordForm onSubmit={handleSubmitNewPasswordForm} />
      </div>
    </FreshModal>
  );
};

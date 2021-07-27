import React, { useState } from 'react';
import block from 'bem-cn';
import './CreateAppContainer.scss';
import { useSelector } from 'react-redux';
import { ButtonGroup, Form } from 'reactstrap';
import {
  Button,
  FormGroup,
  FormLabel as Label,
  Input,
  ModalOld,
  ModalContainer,
  ModalHeader,
  ModalTitleOld,
  Modal,
  ModalTitle
} from '@components';
import { RootState, useAppDispatch } from '../../../../../../redux/store';

const b = block('CreateAppContainer');

interface Props {
  isOpen: boolean;
  onClose(): void;
}

export const CreateAppContainer: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose } = props;

  const dispatch = useAppDispatch();
  const state = useSelector((store: RootState) => store.appManager);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalTitle>Add your app</ModalTitle>
      content here
    </Modal>
  );
};

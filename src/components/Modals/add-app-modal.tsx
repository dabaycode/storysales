import React from 'react';
import { Form } from 'reactstrap';
import {
  Modal,
  ModalContainer,
  ModalHeader,
  ModalTitle,
  Button,
  AppButtons,
  FormGroup,
  FormLabel as Label,
  Input
} from '@components';

export const AddAppModal = ({ ...props }) => (
  <Modal {...props} centered size="sm">
    <ModalContainer>
      <Form>
        <ModalHeader>
          <ModalTitle>Add your app</ModalTitle>
          <AppButtons />
        </ModalHeader>
        <FormGroup>
          <Label required>Your App ID</Label>
          <Input
            color="black"
            placeholder="Example: id123456789 or com.company.app"
            required
            type="text"
          />
        </FormGroup>
        <div className="mt-1_25">
          <Button block color="primary" disabled text="Add app" />
        </div>
      </Form>
    </ModalContainer>
  </Modal>
);

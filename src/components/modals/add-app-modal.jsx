import React from 'react';
import { Form } from 'reactstrap'
import { Modal, ModalContainer, ModalHeader, ModalTitle } from 'components/modal/index'
import Button from 'components/button/button'
import AppButtons from 'components/buttons/app-buttons'
import { FormGroup, FormLabel as Label } from 'components/form/index';
import Input from 'components/input/input';

const AddAppModal = ({ ...props }) => (
  <Modal {...props} centered size="sm">
    <ModalContainer>
      <Form>
        <ModalHeader>
          <ModalTitle>Add your app</ModalTitle>
          <AppButtons />
        </ModalHeader>
        <FormGroup>
          <Label required>
            Your App ID
          </Label>
          <Input type="text" placeholder="Example: id123456789 or com.company.app" required color="black" />
        </FormGroup>
        <div className="mt-1_25">
          <Button color="primary" block disabled text="Add app" />
        </div>
      </Form>
    </ModalContainer>
  </Modal>
);

export default AddAppModal;

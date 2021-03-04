import React from 'react';
import { Form } from 'reactstrap';
import { Modal, ModalContainer } from '@components/modal/index';
import { FormGroup, FormLabel as Label } from '@components/form/index';
import { Button } from '@components/button';
import { Input } from '@components/input';

export const SendInstructionModal = ({ ...props }) => (
  <Modal {...props} centered size="sm">
    <ModalContainer>
      <Form>
        <FormGroup>
          <Label required>Email</Label>
          <Input color="black" placeholder="Email" required type="text" />
        </FormGroup>
        <div className="mt-1_25">
          <Button block color="primary" iconName="send" text="Send instruction" />
        </div>
      </Form>
    </ModalContainer>
  </Modal>
);

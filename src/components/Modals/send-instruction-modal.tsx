import React from 'react';
import { Form } from 'reactstrap';
import {
  ModalOld,
  ModalContainer,
  FormGroup,
  FormLabel as Label,
  Button,
  Input
} from '@components';

export const SendInstructionModal = ({ ...props }) => (
  <ModalOld {...props} centered size="sm">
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
  </ModalOld>
);

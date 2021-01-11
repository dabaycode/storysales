import React  from 'react';
import { Form } from 'reactstrap'
import { Modal, ModalContainer } from 'components/modal/index'
import { FormGroup, FormLabel as Label } from 'components/form/index'
import Button from 'components/button/button'
import Input from 'components/input/input'

const SendInstructionModal = ({...props}) => (
  <Modal {...props} centered size="sm">
    <ModalContainer>
      <Form>
        <FormGroup>
          <Label required>
            Email
          </Label>
          <Input type="text" placeholder="Email" required color="black" />
        </FormGroup>
        <div className="mt-1_25">
          <Button color="primary" block iconName="send" text="Send instruction" />
        </div>
      </Form>
    </ModalContainer>
  </Modal>
);

export default SendInstructionModal;

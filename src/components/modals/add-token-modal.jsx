import React from 'react';
import { Form } from 'reactstrap'
import { FormGroup, FormLabel as Label } from 'components/form/index';
import { Modal, ModalContainer } from 'components/modal/index'
import { Button } from 'components/button/index'
import { CopyInput } from 'components/input/index';
import Icon from 'components/icon/icon';

const AddTokenModal = ({ ...props }) => (
  <Modal {...props} centered size="sm">
    <ModalContainer>
      <Form>
        <header className="d-flex flex-nowrap align-items-center mb-1_25">
          <Icon className="mr-0_5 w-1_75 h-1_75" name="story-sdk" />
          <h6 className="text-sm text-truncate flex-fill">Ingrid Planner for instagram</h6>
        </header>
        <FormGroup>
          <Label iconName="url" helpText="xxx">
            URL Scheme
          </Label>
          <CopyInput value="app://ingripapp" color="black" iconClassName="text-primary" onlyIcon />
        </FormGroup>
        <FormGroup>
          <Label iconName="token" helpText="xxx">
            Test Instance token
          </Label>
          <CopyInput value="app_QZHZ6GhAdrcr6G56hjk8u6uKx2Csug" color="black" iconClassName="text-primary" onlyIcon />
        </FormGroup>
        <div className="mt-1_25">
          <Button color="primary" text="Save" block />
        </div>
      </Form>
    </ModalContainer>
  </Modal>
);

export default AddTokenModal;

import React, { useState } from 'react';
import { Form, ButtonGroup } from 'reactstrap';
import {
  ModalOld,
  ModalContainer,
  ModalHeader,
  ModalTitleOld,
  Button,
  FormGroup,
  FormLabel as Label,
  Input
} from '@components';

export const AddAppModal = ({ ...props }) => {
  const [isSelected, setRSelected] = useState(1);
  const buttonAppleColor = isSelected === 1 ? 'primary' : 'transparent';
  const buttonAndroidColor = isSelected === 2 ? 'primary' : 'transparent';

  return (
    <ModalOld {...props} centered size="sm">
      <ModalContainer>
        <Form>
          <ModalHeader>
            <ModalTitleOld>Add your app</ModalTitleOld>
            <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-12">
              <Button
                active={isSelected === 1}
                className="rounded"
                color={buttonAppleColor}
                iconClassName="text-white"
                iconName="apple"
                onlyIcon
                size="sm"
                text="Apple"
                onClick={() => setRSelected(1)}
              />
              <Button
                active={isSelected === 2}
                className="rounded"
                color={buttonAndroidColor}
                iconClassName="text-green"
                iconName="android"
                onlyIcon
                size="sm"
                text="Android"
                onClick={() => setRSelected(2)}
              />
            </ButtonGroup>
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
    </ModalOld>
  );
};

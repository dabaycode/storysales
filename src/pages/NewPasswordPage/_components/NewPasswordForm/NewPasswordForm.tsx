import React from 'react';
import cn from 'classnames';
import { Form } from 'reactstrap';
import { Button, Input, FormGroup, FormLabel as Label, FormText } from '@components';

type PropsType = {
  className?: string;
};

export const NewPasswordForm = ({ className = '' }: PropsType) => {
  const formClasses = cn('new-password-form', className);

  return (
    <Form action="" className={formClasses}>
      <fieldset>
        <FormGroup>
          <Label required>Code from email</Label>
          <Input color="black" placeholder="Enter Code" required type="text" />
        </FormGroup>
        <FormGroup>
          <Label required>New Password</Label>
          <Input
            color="black"
            iconName="view"
            iconPosition="right"
            placeholder="password"
            required
            type="password"
          />
          <FormText>Password must contain at least 8 characters</FormText>
        </FormGroup>
        <div className="mt-1_25">
          <Button block color="primary" text="Login" />
        </div>
      </fieldset>
    </Form>
  );
};

import React from 'react';
import cn from 'classnames';
import { Form } from 'reactstrap';
import { Button, Input, FormGroup, FormLabel as Label } from '@components';

type PropsType = {
  className?: string;
};

export const ResetPasswordForm = ({ className = '' }: PropsType) => {
  const formClasses = cn('reset-password-form', className);

  return (
    <Form action="" className={formClasses}>
      <fieldset>
        <FormGroup>
          <Label required>Email</Label>
          <Input color="black" placeholder="Email" required type="text" />
        </FormGroup>
        <div className="mt-1_25">
          <Button block color="primary" text="Reset password" />
        </div>
      </fieldset>
    </Form>
  );
};

import React from 'react';
import cn from 'classnames';
import { Form } from 'reactstrap';
import { Button, Input, FormGroup, FormLabel as Label } from '@components';

type PropsType = {
  className?: string;
};

const CLASS_NAME = 'LoginForm';

export const LoginForm = ({ className = '' }: PropsType) => (
  <Form className={cn(CLASS_NAME)}>
    <fieldset>
      <FormGroup>
        <Label required>Email</Label>
        <Input
          color="black"
          placeholder="Email"
          required
          text="seraleev.viktor@gmail.com"
          type="text"
        />
      </FormGroup>
      <FormGroup>
        <Label>Password</Label>
        <Input color="black" placeholder="Password" required type="password" />
      </FormGroup>
      <div className="mt-1_25">
        <Button block color="primary" text="Login" />
      </div>
    </fieldset>
  </Form>
);

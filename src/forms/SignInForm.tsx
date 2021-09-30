import React from 'react';
import { Field, reduxForm } from 'redux-form';
import { validators, renderField } from '@utils';
import { Button } from '@custom';

export const SignInForm = reduxForm({
  form: 'signIn'
})((props) => {
  const { handleSubmit, submitting, invalid, pristine } = props;

  return (
    <form onSubmit={handleSubmit}>
      <Field
        component={renderField}
        label="Email*"
        name="email"
        placeholder="Email"
        type="email"
        validate={[validators.required, validators.email]}
      />
      <Field
        component={renderField}
        label="Password*"
        name="password"
        placeholder="Password"
        type="password"
        validate={[validators.required, validators.password]}
      />
      <Button block disabled={invalid || submitting || pristine} text="Sign in" type="submit" />
    </form>
  );
});

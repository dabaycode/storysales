import React from 'react';
import { Field, reduxForm } from 'redux-form';
import { validators, renderField } from '@utils';
import { Button } from '@custom';

export const ResetPasswordForm = reduxForm({
  form: 'resetPassword'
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
      <Button
        block
        disabled={invalid || submitting || pristine}
        text="Reset Password"
        type="submit"
      />
    </form>
  );
});

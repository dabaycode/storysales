import React from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { validators, renderField, renderLightField } from '@utils';
import { Button } from '@custom';
import { FreshButton } from '@components/fresh';
import './ResetPasswordForm.scss';

const b = block('ResetPasswordForm');

export const ResetPasswordForm = reduxForm({
  form: 'resetPassword'
})((props) => {
  const { handleSubmit, submitting, invalid, pristine } = props;

  return (
    <form className={b()} onSubmit={handleSubmit}>
      <Field
        component={renderLightField}
        label="Email"
        name="email"
        placeholder="Enter your email"
        type="email"
        validate={[validators.required, validators.email]}
      />
      <FreshButton
        className={b('btn').toString()}
        disabled={invalid || submitting || pristine}
        text="Reset Password"
        type="submit"
      />
    </form>
  );
});

import React from 'react';
import { Field, reduxForm } from 'redux-form';
import { validators, renderField } from '@utils';
import { Button } from '@custom';

export const NewPasswordForm = reduxForm({
  form: 'newPassword'
})((props) => {
  const { handleSubmit, submitting, invalid, pristine } = props;

  return (
    <form onSubmit={handleSubmit}>
      <Field
        autoComplete="off"
        component={renderField}
        label="Code from email"
        name="code"
        type="number"
        validate={[validators.required]}
      />
      <Field
        component={renderField}
        label="New password"
        name="password"
        type="password"
        validate={[
          validators.required,
          validators.password,
          validators.minLength(8),
          validators.maxLength(256)
        ]}
      />
      <Button
        block
        disabled={invalid || submitting || pristine}
        text="Update Password"
        type="submit"
      />
    </form>
  );
});

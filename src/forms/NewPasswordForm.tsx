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
        // autoComplete="off"
        component={renderField}
        label="Code from email*"
        name="code"
        placeholder="Enter code"
        type="text"
        validate={[validators.required]}
      />
      <Field
        component={renderField}
        label="New password*"
        name="password"
        placeholder="Password"
        type="password"
        validate={[
          validators.required,
          validators.password
          // validators.minLength(8),
          // validators.maxLength(256)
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

import React from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { validators, renderLightField } from '@utils';
import { FreshButton } from '@components/fresh';
import './NewPasswordForm.scss';

const b = block('NewPasswordForm');

export const NewPasswordForm = reduxForm({
  form: 'newPassword'
})((props) => {
  const { handleSubmit, submitting, invalid, pristine } = props;

  return (
    <form onSubmit={handleSubmit}>
      <Field
        autoComplete="off"
        component={renderLightField}
        label="Code from email"
        name="code"
        placeholder="Enter code from email"
        type="text"
        validate={[validators.required]}
      />
      <Field
        autoComplete="off"
        component={renderLightField}
        label="New password"
        name="password"
        placeholder="Enter new password"
        type="password"
        validate={[
          validators.required,
          validators.password
          // validators.minLength(8),
          // validators.maxLength(256)
        ]}
      />
      <FreshButton
        className={b('btn').toString()}
        disabled={invalid || submitting || pristine}
        text="Update Password"
        type="submit"
      />
    </form>
  );
});

import React from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { validators, renderField, renderLightField } from '@utils';
import { FreshButton } from '@components/fresh';
import './SignInForm.scss';

const b = block('SignInForm');

export const SignInForm = reduxForm({
  form: 'signIn'
})((props) => {
  const { handleSubmit, submitting, invalid, pristine } = props;

  return (
    <form className={b()} onSubmit={handleSubmit}>
      <Field
        component={renderLightField}
        label="Email"
        name="email"
        placeholder="Email"
        type="email"
        validate={[validators.required, validators.email]}
      />
      <Field
        component={renderLightField}
        label="Password"
        name="password"
        placeholder="Password"
        type="password"
        validate={[validators.required, validators.password]}
      />
      <FreshButton
        className={b('btn').toString()}
        disabled={invalid || submitting || pristine}
        text="Sign in"
        type="submit"
      />
    </form>
  );
});

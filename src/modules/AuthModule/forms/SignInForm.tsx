import React from 'react';
import { Field, reduxForm } from 'redux-form';
import { validators, renderField } from '@utils';

export const SignInForm = reduxForm({
  form: 'signIn'
})((props) => {
  const { handleSubmit, submitting } = props;

  return (
    <form onSubmit={handleSubmit}>
      <Field
        component={renderField}
        label="Email"
        name="email"
        type="email"
        validate={[validators.required, validators.email]}
      />
      <Field
        component={renderField}
        label="Password"
        name="password"
        type="password"
        validate={[validators.required]}
      />
      <div>
        <button disabled={submitting} type="submit">
          Sign in
        </button>
      </div>
    </form>
  );
});

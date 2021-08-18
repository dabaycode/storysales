import React from 'react';
import { Field, reduxForm } from 'redux-form';
import { CustomInput } from 'reactstrap';
import { validators, renderField } from '@utils';
import { Button } from '@custom';
import { FormGroup } from '@components';

export const SignUpForm = reduxForm({
  form: 'signUp'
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
        label="Full name"
        name="full_name"
        type="text"
        validate={[validators.required]}
      />
      <Field
        component={renderField}
        label="Password"
        name="password"
        type="password"
        validate={[
          validators.required,
          validators.password,
          validators.minLength(8),
          validators.maxLength(256)
        ]}
      />
      <FormGroup>
        <CustomInput
          htmlFor="accept"
          id="accept"
          label="I accept Privacy Policy*"
          type="checkbox"
        />
      </FormGroup>
      <Button block disabled={submitting} text="Next" type="submit" />
    </form>
  );
});

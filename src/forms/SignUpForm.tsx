import React from 'react';
import { Field, reduxForm } from 'redux-form';
import { CustomInput } from 'reactstrap';
import { validators, renderField } from '@utils';
import { Button } from '@custom';
import { FormGroup, Checkbox } from '@components';

const signUpValidate = (values: any) => {
  const errors: any = {};

  if (!values.privacyPolicy) {
    errors.privacyPolicy = 'Required field';
  }

  return errors;
};

export const SignUpForm = reduxForm({
  form: 'signUp',
  validate: signUpValidate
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
        label="Full name*"
        name="full_name"
        placeholder="Full name"
        type="text"
        validate={[validators.required]}
      />
      <Field
        component={renderField}
        label="Password*"
        name="password"
        placeholder="Password"
        type="password"
        validate={[
          validators.required,
          validators.password,
          validators.minLength(8),
          validators.maxLength(256)
        ]}
      />
      <Field
        component={({ name, input }: any) => (
          <FormGroup>
            <Checkbox
              label={
                <>
                  I accept{' '}
                  <a
                    href="https://legal.storysdk.com/privacy-policy"
                    rel="noreferrer"
                    style={{ textDecoration: 'underline' }}
                    target="_blank"
                  >
                    Privacy Policy
                  </a>
                  *
                </>
              }
              name={name}
              value={input.value}
              onChange={input.onChange}
            />
          </FormGroup>
        )}
        name="privacyPolicy"
        value={false}
      />
      <Button block disabled={invalid || submitting || pristine} text="Next" type="submit" />
    </form>
  );
});

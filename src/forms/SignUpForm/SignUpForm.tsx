import React from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { validators, renderField, renderLightField } from '@utils';
import { FormGroup, Checkbox } from '@components';
import { FreshButton, FreshCheckbox } from '@components/fresh';
import './SignUpForm.scss';

const signUpValidate = (values: any) => {
  const errors: any = {};

  if (!values.privacyPolicy) {
    errors.privacyPolicy = 'Required field';
  }

  return errors;
};

const b = block('SignUpForm');

export const SignUpForm = reduxForm({
  form: 'signUp',
  validate: signUpValidate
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
      <Field
        component={renderLightField}
        label="Full name"
        name="full_name"
        placeholder="Enter your full name"
        type="text"
        validate={[validators.required]}
      />
      <Field
        autocomplete="off"
        component={renderLightField}
        label="Password"
        name="password"
        placeholder="Enter your password"
        type="password"
        validate={[
          validators.required,
          validators.password,
          validators.minLength(8),
          validators.maxLength(256)
        ]}
      />
      <Field
        className={b('privacy')}
        component={({ name, input, meta: { touched, error, warning } }: any) => (
          <FormGroup>
            <FreshCheckbox
              invalid={!!error}
              label={
                <>
                  I accept{' '}
                  <a
                    href="https://legal.storysdk.com/privacy-policy"
                    rel="noreferrer"
                    target="_blank"
                  >
                    Privacy Policy
                  </a>
                </>
              }
              name={name}
              value={input.value}
              onChange={input.onChange}
            />
            {error &&
              ((
                <span
                  style={{
                    fontSize: '12px',
                    lineHeight: '18px',
                    color: '#EE2E2E',
                    display: 'block',
                    marginTop: '12px'
                  }}
                >
                  You must accept the privacy policy
                </span>
              ) ||
                (warning && <span>{warning}</span>))}
          </FormGroup>
        )}
        name="privacyPolicy"
        validate={[validators.required]}
        value={false}
      />

      <FreshButton
        className={b('btn').toString()}
        disabled={invalid || submitting || pristine}
        text="Next"
        type="submit"
      />
    </form>
  );
});

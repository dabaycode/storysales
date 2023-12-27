import React from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { CredentialResponse, GoogleLogin } from '@react-oauth/google';
import { validators, renderLightField } from '@utils';
import { FreshButton } from '@components/_fresh';
import './SignInForm.scss';
import { IconGoogle } from '@components';

const b = block('SignInForm');

export const SignInForm = reduxForm({
  form: 'signIn'
})((props) => {
  const { handleSubmit, submitting, invalid, pristine } = props;
  const { t } = useTranslation();

  const responseMessage = (response: CredentialResponse) => {
    console.log(response);
  };

  const errorMessage = () => {
    console.log('error');
  };

  return (
    <form className={b()} onSubmit={handleSubmit}>
      <div className={b('socialContainer')}>
        <FreshButton
          className={b('btn')}
          color="transparent-grey-light"
          leftIcon={<IconGoogle className={b('btnIcon').toString()} />}
          text={t('auth.signInWithGoogle')}
        />
      </div>

      <Field
        component={renderLightField}
        label={t('auth.email')}
        name="email"
        placeholder={t('auth.email')}
        type="email"
        validate={[validators.required, validators.email]}
      />
      <Field
        component={renderLightField}
        label={t('auth.password')}
        name="password"
        placeholder={t('auth.password')}
        type="password"
        validate={[validators.required]}
      />
      <FreshButton
        className={b('btn').toString()}
        disabled={invalid || submitting || pristine}
        text={t('auth.signIn')}
        type="submit"
      />
    </form>
  );
});

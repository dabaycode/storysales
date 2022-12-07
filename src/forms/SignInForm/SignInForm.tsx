import React from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { validators, renderLightField } from '@utils';
import { FreshButton } from '@components/_fresh';

import './SignInForm.scss';

const b = block('SignInForm');

export const SignInForm = reduxForm({
  form: 'signIn'
})((props) => {
  const { handleSubmit, submitting, invalid, pristine } = props;
  const { t } = useTranslation();

  return (
    <form className={b()} onSubmit={handleSubmit}>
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
        validate={[validators.required, validators.password]}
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

import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import axios from 'axios';
import { SignInForm } from '@forms';
import { userSlice, informSlice } from '@features';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '@layouts';
import { Auth } from '@utils';
import { useAppDispatch } from '../../../store';
import { FooterLinks } from '../_components';

export const SignInPage: React.FunctionComponent = () => {
  const history = useHistory();
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  if (localStorage.getItem('auth')) {
    history.push('/dashboard');
  }

  const handleSubmit: FormSubmitHandler = (data: any) => {
    fetch(`${process.env.REACT_APP_API_URL}/auth/sign-in`, {
      method: 'post',
      body: JSON.stringify(data)
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          dispatch(userSlice.actions.setEmail(data.email));

          Auth.setStorage({
            ...response,
            user: { ...response.user, email: data.email }
          });

          axios.defaults.headers.common = { Authorization: `Bearer ${response.access_token}` };
          history.push('/dashboard');
        } else if (
          response.error === 'mongo: no documents in result' ||
          response.error === 'invalid params'
        ) {
          dispatch(
            informSlice.actions.addMessage({
              type: 'error',
              text: t('errors.invalidEmailOrPassword')
            })
          );
        } else {
          dispatch(
            informSlice.actions.addMessage({
              type: 'error',
              text: t('errors.somethingWentWrong')
            })
          );
        }
      });
  };

  return (
    <AuthLayout
      footer={
        <>
          <FooterLinks
            links={[
              {
                title: t('auth.forgetPassword'),
                href: '/auth/reset-password'
              },
              {
                title: t('auth.signUp'),
                href: '/signup'
              },
              {
                title: t('auth.help'),
                href: 'https://docs.storysdk.com/'
              }
            ]}
          />
        </>
      }
      template="form"
      title={t('auth.welcomeBack')}
    >
      <SignInForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

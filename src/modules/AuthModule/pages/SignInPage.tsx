import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import axios from 'axios';
import { SignInForm } from '@forms';
import { userSlice, informSlice } from '@features';
import { AuthLayout } from '@layouts';
import { Auth } from '@utils';
import { RootState, useAppDispatch } from '../../../store';
import { FooterLinks } from '../_components';

export const SignInPage: React.FunctionComponent = () => {
  const history = useHistory();
  const dispatch = useAppDispatch();

  if (localStorage.getItem('auth')) {
    history.push('/dashboard');
  }

  const handleSubmit: FormSubmitHandler = (data: any) => {
    fetch(
      `${
        process.env.TARGET_ENV === 'production'
          ? process.env.REACT_APP_API_URL_PRODUCTION
          : process.env.REACT_APP_API_URL
      }/auth/sign-in`,
      {
        method: 'post',
        body: JSON.stringify(data)
      }
    )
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
              text: 'Invalid email or password'
            })
          );
        } else {
          dispatch(
            informSlice.actions.addMessage({
              type: 'error',
              text: 'Something went wrong'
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
                title: 'Forget password',
                href: '/auth/reset-password'
              },
              {
                title: 'Sign Up',
                href: '/signup'
              },
              {
                title: 'Help',
                href: 'https://docs.storysdk.com/'
              }
            ]}
          />
        </>
      }
      template="form"
      title="Welcome back"
    >
      <SignInForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

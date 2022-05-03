import React from 'react';
import axios from 'axios';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { Link, useHistory } from 'react-router-dom';
import { SignUpForm } from '@forms';
import { userSlice, informSlice } from '@features';
import { AuthLayout } from '@layouts';
import { RootState, useAppDispatch } from '../../../store';
import { FooterLinks } from '../_components';

export const SignUpPage: React.FunctionComponent = (props) => {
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
      }/auth/sign-up`,
      {
        method: 'post',
        body: JSON.stringify({
          ...data,
          password_confirmation: data.password
        })
      }
    )
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          dispatch(userSlice.actions.setEmail(data.email));

          history.push('/confirm');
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
                title: 'Sign In',
                href: '/'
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
      title="Create account now"
    >
      <SignUpForm initialValues={{ privacyPolicy: true }} onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

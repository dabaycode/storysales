import React from 'react';
import axios from 'axios';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { Link, useHistory } from 'react-router-dom';
import { SignUpForm } from '@forms';
import { AuthLayout } from '@layouts';
import { RootState, useAppDispatch } from '../../../store';
import { userSlice } from '../../../features/user';

export const SignUpPage: React.FunctionComponent = (props) => {
  const history = useHistory();
  const dispatch = useAppDispatch();

  if (localStorage.getItem('auth')) {
    history.push('/dashboard');
  }

  const handleSubmit: FormSubmitHandler = (data: any) => {
    fetch('https://api.diffapp.link/api/v1/auth/sign-up', {
      method: 'post',
      body: JSON.stringify({
        ...data,
        password_confirmation: data.password
      })
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          dispatch(userSlice.actions.setEmail(data.email));

          // localStorage.setItem('auth', JSON.stringify(response));
          // axios.defaults.headers.common = {
          //   Authorization: `Bearer ${response.access_token}`
          // };
          history.push('/confirm');
        }
      });
  };

  return (
    <AuthLayout
      footer={
        <>
          <Link to="/">Sign In</Link> - <a href="https://docs.storysdk.com/">Help</a>
        </>
      }
      template="form"
      title="Nice to meet you! Create account now."
    >
      <SignUpForm initialValues={{ privacyPolicy: true }} onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

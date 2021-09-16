import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import axios from 'axios';
import { SignInForm } from '@forms';
import { AuthLayout } from '@layouts';

export const SignInPage: React.FunctionComponent = () => {
  const history = useHistory();

  if (localStorage.getItem('auth')) {
    history.push('/dashboard');
  }

  const handleSubmit: FormSubmitHandler = (data) => {
    fetch('https://api.diffapp.link/api/v1/auth/sign-in', {
      method: 'post',
      body: JSON.stringify(data)
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          localStorage.setItem('auth', JSON.stringify(response));
          axios.defaults.headers.common = { Authorization: `Bearer ${response.access_token}` };
          history.push('/dashboard');
        }
      });
  };

  return (
    <AuthLayout
      footer={
        <>
          <Link to="/auth/reset-password">Forget password</Link> - <Link to="/signup">Sign Up</Link>{' '}
          - <Link to="/help">Help</Link>
        </>
      }
      template="form"
      title="Welcome back!"
    >
      <SignInForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

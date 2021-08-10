import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { Link, useHistory } from 'react-router-dom';
import { AuthLayout } from '@layouts';
import { SignUpForm } from '../forms/SignUpForm';

const SignUpPage: React.FunctionComponent = (props) => {
  const history = useHistory();

  if (localStorage.getItem('auth')) {
    history.push('/dashboard');
  }

  const handleSubmit: FormSubmitHandler = (data: any) => {
    fetch('https://app.diffapp.link/api/v1/auth/sign-up', {
      method: 'post',
      body: JSON.stringify({
        ...data,
        password_confirmation: data.password
      })
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          localStorage.setItem('auth', JSON.stringify(response));
          history.push('/dashboard');
        } else {
          alert('Ошибка авторизации');
        }
      });
  };

  return (
    <AuthLayout
      footer={
        <>
          <Link to="/signin">Sign In</Link> - <Link to="/help">Help</Link>
        </>
      }
      title="Sign Up to StorySDK"
    >
      <SignUpForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

export default SignUpPage;

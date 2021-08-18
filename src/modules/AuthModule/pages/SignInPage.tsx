import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import { AuthLayout } from '@layouts';
import { SignInForm } from '../forms/SignInForm';

const SignInPage: React.FunctionComponent = (props) => {
  const history = useHistory();

  if (localStorage.getItem('auth')) {
    history.push('/dashboard');
  }

  const handleSubmit: FormSubmitHandler = (data) => {
    fetch('https://app.diffapp.link/api/v1/auth/sign-in', {
      method: 'post',
      body: JSON.stringify(data)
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
          <Link to="/auth/reset-password">Forget password</Link> - <Link to="/signup">Sign Up</Link>{' '}
          - <Link to="/help">Help</Link>
        </>
      }
      title="Sign In to StorySDK"
    >
      <SignInForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

export default SignInPage;

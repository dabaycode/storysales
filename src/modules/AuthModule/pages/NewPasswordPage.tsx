import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import { AuthLayout } from '@layouts';
import { SignInForm } from '../forms/SignInForm';
import { NewPasswordForm } from '../forms/NewPasswordForm';

const NewPasswordPage: React.FunctionComponent = (props) => {
  const history = useHistory();

  const handleSubmit: FormSubmitHandler = (data) => {
    fetch('https://app.diffapp.link/api/v1/auth/new-password', {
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
    <AuthLayout footer={<Link to="/signin">Back to Login</Link>} title="New Password">
      <NewPasswordForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

export default NewPasswordPage;

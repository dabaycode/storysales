import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import { NewPasswordForm } from '@forms';
import { AuthLayout } from '@layouts';

export const NewPasswordPage: React.FC = () => {
  const history = useHistory();

  const handleSubmit: FormSubmitHandler = (data) => {
    fetch('https://api.diffapp.link/api/v1/auth/new-password', {
      method: 'post',
      body: JSON.stringify(data)
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          localStorage.setItem('auth', JSON.stringify(response));
          history.push('/dashboard');
        }
      });
  };

  return (
    <AuthLayout footer={<Link to="/">Back to Login</Link>} template="form" title="New Password">
      <NewPasswordForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

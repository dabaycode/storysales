import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import { ResetPasswordForm } from '@forms';
import { AuthLayout } from '@layouts';

export const ResetPasswordPage: React.FC = () => {
  const history = useHistory();

  const handleSubmit: FormSubmitHandler = (data) => {
    fetch('https://api.diffapp.link/api/v1/auth/reset-password', {
      method: 'post',
      body: JSON.stringify(data)
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          history.push('/auth/new-password');
        }
      });
  };

  return (
    <AuthLayout footer={<Link to="/">Back to Login</Link>} template="form" title="Reset Password">
      <ResetPasswordForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

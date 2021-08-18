import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import { AuthLayout } from '@layouts';
import { SignInForm } from '../forms/SignInForm';
import { ResetPasswordForm } from '../forms/ResetPasswordForm';

const ResetPasswordPage: React.FunctionComponent = (props) => {
  const history = useHistory();

  const handleSubmit: FormSubmitHandler = (data) => {
    fetch('https://app.diffapp.link/api/v1/auth/reset-password', {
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
    <AuthLayout footer={<Link to="/signin">Back to Login</Link>} title="Reset Password">
      <ResetPasswordForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

export default ResetPasswordPage;

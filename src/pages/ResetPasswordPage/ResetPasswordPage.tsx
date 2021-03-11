import React, { useCallback } from 'react';
import { withRouter } from 'react-router-dom';
import { AuthLayout } from '@layouts';
import { LOGIN_ROUTE } from '@constants';
import { ResetPasswordForm } from './_components';

const Footer = () => (
  <>
    <a className="text-black" href="/login">
      Back to Login
    </a>
  </>
);

export const ResetPasswordPage = withRouter(({ history }) => {
  const handleGoLogin = useCallback(() => {
    history.replace(LOGIN_ROUTE);
  }, [history]);

  return (
    <AuthLayout footer={Footer} title="Reset Password">
      <ResetPasswordForm />
    </AuthLayout>
  );
});

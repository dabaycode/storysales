import React, { useCallback } from 'react';
import { withRouter } from 'react-router-dom';
import { AuthLayout } from '@layouts';
import { LOGIN_ROUTE } from '@constants';
import { NewPasswordForm } from './_components';

const Footer = () => (
  <>
    <a className="text-black" href="/login">
      Login
    </a>
    <span className="mx-0_5">-</span>
    <a className="text-black" href="/help">
      Help
    </a>
  </>
);

export const NewPasswordPage = withRouter(({ history }) => {
  const handleGoLogin = useCallback(() => {
    history.replace(LOGIN_ROUTE);
  }, [history]);

  return (
    <AuthLayout footer={Footer} title="New Password">
      <NewPasswordForm />
    </AuthLayout>
  );
});

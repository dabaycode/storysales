import React, { useCallback } from 'react';
import { AuthLayout } from '@layouts';
import { withRouter } from 'react-router-dom';
import { LOGIN_ROUTE } from '@constants';
import { RegistrationForm } from './_components';

const Footer = () => (
  <>
    <a className="text-black" href="/login">
      Back to Login
    </a>
  </>
);

export const RegistrationPage = withRouter(({ history }) => {
  const handleGoLogin = useCallback(() => {
    history.replace(LOGIN_ROUTE);
  }, [history]);

  return (
    <AuthLayout footer={Footer} title="Sign Up to StorySDK">
      <RegistrationForm />
    </AuthLayout>
  );
});

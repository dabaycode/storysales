import React from 'react';
import { Layout } from 'components/layout';
import { AuthContainer } from 'pages/auth/LoginPage/_components/AuthContainer';

const Footer = () => (
  <footer className="mt-1_25 text-center">
    <a className="text-black" href="/login">
      Back to Login
    </a>
  </footer>
);

export const ResetPasswordPage = () => (
  <Layout center>
    <AuthContainer footer={Footer} title="Reset Password" />
  </Layout>
);

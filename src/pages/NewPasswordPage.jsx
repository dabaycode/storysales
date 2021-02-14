import React from 'react';
import { Layout } from 'components/layout';
import { AuthContainer } from 'pages/auth/LoginPage/_components/AuthContainer';

const Footer = () => (
  <footer className="mt-1_25 text-center">
    <a className="text-black" href="/login">
      Login
    </a>
    <span className="mx-0_5">-</span>
    <a className="text-black" href="/help">
      Help
    </a>
  </footer>
);

export const NewPasswordPage = () => (
  <Layout center>
    <AuthContainer footer={Footer} title="New Password" />
  </Layout>
);

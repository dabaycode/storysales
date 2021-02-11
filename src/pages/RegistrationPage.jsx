import React from 'react';
import { Layout } from 'components/layout';
import { AuthContainer } from 'pages/LoginPage/_components/AuthContainer';

export const RegistrationPage = () => (
  <Layout center>
    <AuthContainer variant="signup" />
  </Layout>
);

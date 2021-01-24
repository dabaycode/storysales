import React from 'react';
import { Layout } from 'components/layout';
import { AuthContainer } from 'pages/LoginPage/_components/AuthContainer';

export const LoginPage = () => (
  <Layout center>
    <AuthContainer variant="login" />
  </Layout>
);

import React from 'react';
import { Layout } from 'components/layout';
import { AuthContainer } from 'pages/LoginPage/_conponents/AuthContainer';

export const LoginPage = () => (
  <Layout center>
    <AuthContainer variant="login" />
  </Layout>
);

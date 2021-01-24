import React from 'react';
import { Layout } from 'components/layout';
import { AuthContainer } from 'pages/LoginPage/_conponents/AuthContainer';

const ResetPasswordPage = () => (
  <Layout center>
    <AuthContainer variant="reset-password" />
  </Layout>
);

export default ResetPasswordPage;

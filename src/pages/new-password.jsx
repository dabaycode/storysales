import React from 'react';
import { Layout } from 'components/layout';
import { AuthContainer } from 'pages/LoginPage/_components/AuthContainer';

const NewPasswordPage = () => (
  <Layout center>
    <AuthContainer variant="new-password" />
  </Layout>
);

export default NewPasswordPage;

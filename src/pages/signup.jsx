import React from 'react';
import { Layout } from 'components/layout';
import { AuthContainer } from 'pages/LoginPage/_conponents/AuthContainer';

const SignupPage = () => (
  <Layout center>
    <AuthContainer variant="signup" />
  </Layout>
);

export default SignupPage;

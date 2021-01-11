import React from 'react';
import Layout from 'components/layout/layout';
import LoginRegisterContainer from 'components/login-register/login-register-container';

const LoginPage = () => (
  <Layout center>
    <LoginRegisterContainer variant="login" />
  </Layout>
);

export default LoginPage;

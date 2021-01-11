import React from 'react';
import Layout from 'components/layout/layout';
import LoginRegisterContainer from 'components/login-register/login-register-container';

const SignupPage = () => (
  <Layout center>
    <LoginRegisterContainer variant="signup" />
  </Layout>
);

export default SignupPage;

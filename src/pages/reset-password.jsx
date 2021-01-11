import React from 'react';
import Layout from 'components/layout/layout';
import LoginRegisterContainer from 'components/login-register/login-register-container';

const ResetPasswordPage = () => (
  <Layout center>
    <LoginRegisterContainer variant="reset-password" />
  </Layout>
);

export default ResetPasswordPage;

import React from 'react';
import Layout from 'components/layout/layout';
import LoginRegisterContainer from 'components/login-register/login-register-container';

const NewPasswordPage = () => (
  <Layout center>
    <LoginRegisterContainer variant="new-password" />
  </Layout>
);

export default NewPasswordPage;

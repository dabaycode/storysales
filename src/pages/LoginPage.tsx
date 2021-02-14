import React from 'react';
import { Layout } from 'components/layout';
import { AuthLayout } from 'layouts';
import { LoginForm } from '../forms';

const Footer = () => (
  <footer className="mt-1_25 text-center">
    <a className="text-black" href="/reset-password">
      Forget Password
    </a>
    <span className="mx-0_5">-</span>
    <a className="text-black" href="/signup">
      Sign Up
    </a>
    <span className="mx-0_5">-</span>
    <a className="text-black" href="/help">
      Help
    </a>
  </footer>
);

export const LoginPage = () => (
  <Layout center>
    <AuthLayout footer={Footer} form={LoginForm} title="Sign In to StorySDK" />
  </Layout>
);

import React from 'react';
import { AppLayout, AuthLayout } from '@layouts';

const Footer = () => (
  <footer className="mt-1_25 text-center">
    <a className="text-black" href="/login">
      Back to Login
    </a>
  </footer>
);

export const ResetPasswordPage = () => (
  <AppLayout center>
    <AuthLayout footer={Footer} title="Reset Password">
      <div>reset password</div>
    </AuthLayout>
  </AppLayout>
);

import React from 'react';
import { AppLayout, AuthLayout } from '@layouts';

const Footer = () => (
  <footer className="mt-1_25 text-center">
    <a className="text-black" href="/login">
      Login
    </a>
    <span className="mx-0_5">-</span>
    <a className="text-black" href="/help">
      Help
    </a>
  </footer>
);

export const NewPasswordPage = () => (
  <AppLayout center>
    <AuthLayout footer={Footer} title="New Password">
      <div>new password</div>
    </AuthLayout>
  </AppLayout>
);

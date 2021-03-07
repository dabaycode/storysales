import React from 'react';
import { AuthLayout } from '@layouts';
import { RegistrationForm } from './_components';

const Footer = () => (
  <footer className="mt-1_25 text-center">
    <a className="text-black" href="/login">
      Back to Login
    </a>
  </footer>
);

export const RegistrationPage = () => (
  <AuthLayout footer={Footer} title="Sign Up to StorySDK">
    <RegistrationForm />
  </AuthLayout>
);

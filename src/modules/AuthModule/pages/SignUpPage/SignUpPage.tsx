import React from 'react';
import { AuthLayout } from '@layouts';
import { RegistrationForm } from '../../../../pages/RegistrationPage/_components';

export const SignUpPage: React.FunctionComponent = (props) => (
  <AuthLayout footer={null} title="Sign Up to StorySDK">
    <RegistrationForm />
  </AuthLayout>
);

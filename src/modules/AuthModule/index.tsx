import React from 'react';
import { Routes, Route } from 'react-router-dom';
import {
  SignInPage,
  SignUpPage,
  NewPasswordPage,
  ResetPasswordPage,
  ConfirmEmailPage,
  ConfirmEmailRedirectPage,
  ReturnToFigmaPage,
  JoinTheTeamRedirectPage,
  GoogleAuthRedirectPage,
  MicrosoftAuthRedirectPage
} from './pages';

export const AuthModule: React.FunctionComponent = () => (
  <Routes>
    <Route path="/" element={<SignInPage />} />
    <Route path="/signup" element={<SignUpPage />} />
    <Route path="/returnToFigma" element={<ReturnToFigmaPage />} />
    <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
    <Route path="/auth/new-password" element={<NewPasswordPage />} />
    <Route path="/auth/google_callback" element={<GoogleAuthRedirectPage />} />
    <Route path="/auth/microsoft_callback" element={<MicrosoftAuthRedirectPage />} />
    <Route path="/confirm/:token" element={<ConfirmEmailRedirectPage />} />
    <Route path="/team/:appId/join/:id" element={<JoinTheTeamRedirectPage />} />
    <Route path="/confirm" element={<ConfirmEmailPage />} />
  </Routes>
);

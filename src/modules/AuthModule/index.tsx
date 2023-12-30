import React from 'react';
import { Switch, Route } from 'react-router-dom';
import {
  SignInPage,
  SignUpPage,
  NewPasswordPage,
  ResetPasswordPage,
  ConfirmEmailPage,
  ConfirmEmailRedirectPage,
  ReturnToFigmaPage,
  JoinTheTeamRedirectPage
} from './pages';

export const AuthModule: React.FunctionComponent = () => (
  <Switch>
    <Route component={SignInPage} exact path="/" />
    <Route component={SignUpPage} path="/signup" />
    <Route component={ReturnToFigmaPage} exact path="/returnToFigma" />
    <Route component={ResetPasswordPage} path="/auth/reset-password" />
    <Route component={NewPasswordPage} path="/auth/new-password" />
    <Route component={ConfirmEmailRedirectPage} exact path="/confirm/:token" />
    <Route component={JoinTheTeamRedirectPage} exact path="/team/:appId/join/:id" />
    <Route component={ConfirmEmailPage} path="/confirm" />
  </Switch>
);

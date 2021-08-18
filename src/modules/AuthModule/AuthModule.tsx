import React from 'react';
import { Route, Switch } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage';
import SignInPage from './pages/SignInPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import NewPasswordPage from './pages/NewPasswordPage';

export const AuthModule: React.FunctionComponent = () => (
  <Switch>
    <Route exact path="/signup">
      <SignUpPage />
    </Route>
    <Route exact path="/signin">
      <SignInPage />
    </Route>
    <Route exact path="/auth/reset-password">
      <ResetPasswordPage />
    </Route>
    <Route exact path="/auth/new-password">
      <NewPasswordPage />
    </Route>
  </Switch>
);

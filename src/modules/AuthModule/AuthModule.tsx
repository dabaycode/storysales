import React from 'react';
import { Route, Switch } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage';
import SignInPage from './pages/SignInPage';

export const AuthModule: React.FunctionComponent = () => (
  <Switch>
    <Route exact path="/signup">
      <SignUpPage />
    </Route>
    <Route exact path="/signin">
      <SignInPage />
    </Route>
  </Switch>
);

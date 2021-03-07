import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import {
  AppPage,
  EditorPage,
  HomePage,
  LoginPage,
  NewPasswordPage,
  RegistrationPage,
  ResetPasswordPage,
  SettingsPage,
  SDKInstructionPage
} from '@pages';
// import './assets/css/bootstrap-reboot.min.css';
// import './assets/css/bootstrap.min.css';
// import './assets/css/bootstrap-grid.min.css';
// import './assets/css/bootstrap-utilities.min.css';
import './assets/scss/bootstrap.scss';
import './assets/scss-my/app.scss';

export const App = () => (
  <Router>
    <Switch>
      <Route component={HomePage} exact path="/" />
      <Route component={AppPage} path="/app" />
      <Route component={EditorPage} path="/editor" />
      <Route component={LoginPage} path="/login" />
      <Route component={NewPasswordPage} path="/new-password" />
      <Route component={RegistrationPage} path="/signup" />
      <Route component={ResetPasswordPage} path="/reset-password" />
      <Route component={SDKInstructionPage} path="/sdk-instruction" />
      <Route component={SettingsPage} path="/settings/:tab" />
    </Switch>
  </Router>
);

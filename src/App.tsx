import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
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
  SDKInstructionPage,
  DashboardPage
} from '@pages';
import reduxStore from './redux/store';

export const App = () => (
  <ReduxProvider store={reduxStore}>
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
        <Route component={DashboardPage} path="/dashboard" />
      </Switch>
    </Router>
  </ReduxProvider>
);

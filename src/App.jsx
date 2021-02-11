import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import { RegistrationPage } from 'pages/RegistrationPage';
import { NewPasswordPage } from 'pages/NewPasswordPage';
import { ResetPasswordPage } from 'pages/ResetPasswordPage';
import { AppPage, HomePage, LoginPage, EditorPage, SettingsPage } from 'pages';
import { SDKInstructionPage } from 'pages/SDKInstructionPage';
import 'assets/scss/app.scss';
import { ReduxStore } from './store';

function App() {
  return (
    <Provider store={ReduxStore}>
      <Router>
        <Switch>
          <Route component={HomePage} exact path="/" />
          <Route component={LoginPage} path="/login" />
          <Route component={RegistrationPage} path="/signup" />
          <Route component={NewPasswordPage} path="/new-password" />
          <Route component={ResetPasswordPage} path="/reset-password" />
          <Route component={SettingsPage} path="/settings" />
          <Route component={EditorPage} path="/editor" />
          <Route component={AppPage} path="/app" />
          <Route component={SDKInstructionPage} path="/sdk-instruction" />
        </Switch>
      </Router>
    </Provider>
  );
}

export default App;

import React from 'react';
// import { Provider } from 'react-redux';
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
} from 'pages';
import 'assets/scss/app.scss';
// import { ReduxStore } from './ReduxStore';

function App() {
  return (
    // <Provider store={ReduxStore}>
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
        <Route component={SettingsPage} path="/settings" />
      </Switch>
    </Router>
    // </Provider>
  );
}

export default App;

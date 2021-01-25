import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import { HomePage } from 'pages/HomePage';
import { LoginPage } from 'pages/LoginPage';
import SignupPage from 'pages/signup';
import NewPasswordPage from 'pages/new-password';
import ResetPasswordPage from 'pages/reset-password';
import AddAppPage from 'pages/add-app';
import AddGroupPage from 'pages/add-group';
import DashboardPage from 'pages/dashboard';
import SDKInstructionPage from 'pages/sdk-instruction';
import { SettingsPage } from 'pages/SettingsPage/SettingsPage';
import { EditorPage } from 'pages/EditorPage';
import Editor2Page from 'pages/editor-2';
import 'assets/scss/app.scss';
import { ReduxStore } from './src/store';

function App() {
  return (
    <Provider store={ReduxStore}>
      <Router>
        <Switch>
          <Route component={HomePage} exact path="/" />
          <Route component={LoginPage} path="/login" />
          <Route component={SignupPage} path="/signup" />
          <Route component={NewPasswordPage} path="/new-password" />
          <Route component={ResetPasswordPage} path="/reset-password" />
          <Route component={SDKInstructionPage} path="/sdk-instruction" />
          <Route component={SettingsPage} path="/settings" />
          <Route component={EditorPage} path="/editor" />
          <Route component={Editor2Page} path="/editor-2" />
          <Route component={AddAppPage} path="/add-app" />
          <Route component={AddGroupPage} path="/add-group" />
          <Route component={DashboardPage} path="/dashboard" />
        </Switch>
      </Router>
    </Provider>
  );
}

export default App;

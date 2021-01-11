import React from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';
import HomePage from 'pages/home';
import LoginPage from 'pages/login';
import SignupPage from 'pages/signup';
import NewPasswordPage from 'pages/new-password';
import ResetPasswordPage from 'pages/reset-password';
import AddAppPage from 'pages/add-app';
import AddGroupPage from 'pages/add-group';
import DashboardPage from 'pages/dashboard';
import SDKInstructionPage from 'pages/sdk-instruction';
import SettingsPage from 'pages/settings';
import EditorPage from 'pages/editor';
import Editor2Page from 'pages/editor-2';
import 'assets/scss/app.scss';

function  App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={HomePage} />
        <Route path="/login" component={LoginPage} />
        <Route path="/signup" component={SignupPage} />
        <Route path="/new-password" component={NewPasswordPage} />
        <Route path="/reset-password" component={ResetPasswordPage} />
        <Route path="/sdk-instruction" component={SDKInstructionPage} />
        <Route path="/settings" component={SettingsPage} />
        <Route path="/editor" component={EditorPage} />
        <Route path="/editor-2" component={Editor2Page} />
        <Route path="/add-app" component={AddAppPage} />
        <Route path="/add-group" component={AddGroupPage} />
        <Route path="/dashboard" component={DashboardPage} />
      </Switch>
    </Router>
  );
}

export default App;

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
import SDKInstructionPage from 'pages/sdk-instruction';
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
        <Route path="/add-app" component={AddAppPage} />
        <Route path="/sdk-instruction" component={SDKInstructionPage} />
      </Switch>
    </Router>
  );
}

export default App;

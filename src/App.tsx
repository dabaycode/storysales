import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import { AppPage, EditorPage, HomePage, SDKInstructionPage, DashboardPage } from '@pages';
import reduxStore from './store';
import { AuthModule } from './modules/AuthModule';

export const App = () => (
  <ReduxProvider store={reduxStore}>
    <Router>
      <Switch>
        <Route component={HomePage} exact path="/" />
        <Route component={AppPage} path="/app" />
        <Route component={EditorPage} path="/editor" />
        <Route component={SDKInstructionPage} path="/sdk-instruction" />
        <Route component={DashboardPage} path="/dashboard" />
      </Switch>
      <AuthModule />
    </Router>
  </ReduxProvider>
);

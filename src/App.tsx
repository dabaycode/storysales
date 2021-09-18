import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthModule, DashboardModule, EditorModule, AccountModule } from '@modules';
import reduxStore from './store';

export const App: React.FC = () => (
  <ReduxProvider store={reduxStore}>
    <Router>
      <AuthModule />
      <DashboardModule />
      <EditorModule />
      <AccountModule />
    </Router>
  </ReduxProvider>
);

import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthModule, DashboardModule, EditorModule } from '@modules';
import reduxStore from './store';

export const App: React.FC = () => (
  <ReduxProvider store={reduxStore}>
    <Router>
      <AuthModule />
      <DashboardModule />
      <EditorModule />
    </Router>
  </ReduxProvider>
);

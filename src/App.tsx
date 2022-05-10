import React, { useEffect } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthModule, DashboardModule, EditorModule, AccountModule } from '@modules';
import { FontsContainer } from '@features';
import { Auth, LocaleWrapper } from '@utils';
import { MessagesContainer } from './features/inform/index';
import reduxStore from './store';

export const App: React.FC = () => {
  useEffect(() => {
    Auth.refreshAccessToken();
  }, []);

  return (
    <ReduxProvider store={reduxStore}>
      <LocaleWrapper>
        <Router>
          <AuthModule />
          <DashboardModule />
          <EditorModule />
          <AccountModule />

          <FontsContainer />
        </Router>

        <MessagesContainer />
      </LocaleWrapper>
    </ReduxProvider>
  );
};

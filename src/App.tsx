import React, { useEffect } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { QueryParamProvider } from 'use-query-params';
import { ReactRouter5Adapter } from 'use-query-params/adapters/react-router-5';
import { parse, stringify } from 'query-string';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthModule, DashboardModule, EditorModule, AccountModule, SharingModule } from '@modules';
import { FontsContainer } from '@features';
import ReactGA from 'react-ga4';
import { LocaleWrapper } from '@hocs';
import { Auth } from '@utils';
import { MessagesContainer } from './features/inform/index';
import reduxStore from './store';

const TRACKING_ID = 'G-LY917W3YSL';

export const App: React.FC = () => {
  useEffect(() => {
    throw new Error('Test error');

    Auth.refreshAccessToken();
    if (process.env.NODE_ENV === 'production') {
      ReactGA.initialize(TRACKING_ID);
      ReactGA.send({ hitType: 'pageview', page: window.location.pathname });
    }
  }, []);

  return (
    <ReduxProvider store={reduxStore}>
      <LocaleWrapper>
        <Router>
          <QueryParamProvider
            adapter={ReactRouter5Adapter}
            options={{
              searchStringToObject: parse,
              objectToSearchString: stringify
            }}
          >
            <AuthModule />
            <DashboardModule />
            <EditorModule />
            <AccountModule />
            <SharingModule />
          </QueryParamProvider>
          <MessagesContainer />
        </Router>

        <FontsContainer />
      </LocaleWrapper>
    </ReduxProvider>
  );
};

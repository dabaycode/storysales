import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { AuthWrapper } from '@utils';
import { DashboardLayout } from './components/DashboardLayout/DashboardLayout';
import { AppStoriesRoute } from './routes/AppStoriesRoute/AppStoriesRoute';
import { AppSettingsRoute } from './routes/AppSettingsRoute/AppSettingsRoute';
import { AppAnalyticsRoute } from './routes/AppAnalyticsRoute/AppAnalyticsRoute';

export const DashboardPage: React.FunctionComponent = (props) => (
  <AuthWrapper>
    <DashboardLayout>
      <Switch>
        <Route exact path="/dashboard">
          <AppStoriesRoute />
        </Route>
        <Route exact path="/dashboard/:appId/stories">
          <AppStoriesRoute />
        </Route>
        <Route exact path="/dashboard/:appId/analytics">
          <AppAnalyticsRoute />
        </Route>
        <Route exact path="/dashboard/:appId/settings">
          <AppSettingsRoute />
        </Route>
      </Switch>
    </DashboardLayout>
  </AuthWrapper>
);

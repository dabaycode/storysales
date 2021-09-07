import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { AuthWrapper } from '@utils';
import { DashboardLayout } from './components/DashboardLayout/DashboardLayout';
import { AppStoriesRoute } from './routes/AppStoriesRoute/AppStoriesRoute';
import { AppSettingsRoute } from './routes/AppSettingsRoute/AppSettingsRoute';
import { AppAnalyticsRoute } from './routes/AppAnalyticsRoute/AppAnalyticsRoute';

export const DashboardPage: React.FunctionComponent = (props) => (
  <AuthWrapper>
    <Switch>
      <Route exact path="/dashboard">
        <DashboardLayout>
          <AppStoriesRoute />
        </DashboardLayout>
      </Route>
      <Route exact path="/dashboard/:appId/stories">
        <DashboardLayout>
          <AppStoriesRoute />
        </DashboardLayout>
      </Route>
      <Route exact path="/dashboard/:appId/stories/:groupId">
        <DashboardLayout>
          <AppStoriesRoute />
        </DashboardLayout>
      </Route>
      <Route exact path="/dashboard/:appId/analytics">
        <DashboardLayout>
          <AppAnalyticsRoute />
        </DashboardLayout>
      </Route>
      <Route exact path="/dashboard/:appId/settings">
        <DashboardLayout>
          <AppSettingsRoute />
        </DashboardLayout>
      </Route>
    </Switch>
  </AuthWrapper>
);

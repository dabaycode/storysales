import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { AuthWrapper } from '@utils';
import { DashboardLayout } from './components/DashboardLayout/DashboardLayout';
import { AppStoriesRoute } from './pages/AppStoriesRoute/AppStoriesRoute';
import { AppSettingsRoute } from './pages/AppSettingsRoute/AppSettingsRoute';
import { AppAnalyticsRoute } from './pages/AppAnalyticsRoute/AppAnalyticsRoute';

export const DashboardModule: React.FunctionComponent = (props) => (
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
      <Route exact path="/dashboard/:appId/analytics/:groupId?">
        <DashboardLayout>
          <AppAnalyticsRoute />
        </DashboardLayout>
      </Route>
      <Route exact path="/dashboard/:appId/settings/:tab?">
        <DashboardLayout>
          <AppSettingsRoute />
        </DashboardLayout>
      </Route>
    </Switch>
  </AuthWrapper>
);

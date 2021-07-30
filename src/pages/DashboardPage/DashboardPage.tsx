import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { AuthWrapper } from '@utils';
import { DashboardLayout } from './components/DashboardLayout/DashboardLayout';
import { AppRoute } from './routes/AppRoute/AppRoute';
import { GroupStoriesRoute } from './routes/GroupStoriesRoute/GroupStoriesRoute';
import { AppSettingsRoute } from './routes/AppSettingsRoute/AppSettingsRoute';
import { GroupSettingsRoute } from './routes/GroupSettingsRoute/GroupSettingsRoute';
import { AppAnalyticsRoute } from './routes/AppAnalyticsRoute/AppAnalyticsRoute';

export const DashboardPage: React.FunctionComponent = (props) => (
  <AuthWrapper>
    <DashboardLayout>
      <Switch>
        <Route exact path="/dashboard">
          <AppRoute />
        </Route>
        <Route exact path="/dashboard/:appId">
          <AppRoute />
        </Route>
        <Route exact path="/dashboard/:appId/analytics">
          <AppAnalyticsRoute />
        </Route>
        <Route exact path="/dashboard/:appId/settings">
          <AppSettingsRoute />
        </Route>
        <Route exact path="/dashboard/:appId/group/:groupId/stories">
          <GroupStoriesRoute />
        </Route>
        <Route exact path="/dashboard/:appId/group/:groupId/settings">
          <GroupSettingsRoute />
        </Route>
      </Switch>
    </DashboardLayout>
  </AuthWrapper>
);

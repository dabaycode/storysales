import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { AuthWrapper } from '@utils';
import { AccountSettingsRoute } from './pages/AccountSettingsRoute/AccountSettingsRoute';
import { AccountModuleLayout } from './_components/AccountModuleLayout/AccountModuleLayout';

export const AccountModule: React.FunctionComponent = (props) => (
  <AuthWrapper>
    <Switch>
      <Route exact path="/account/settings">
        <AccountModuleLayout>
          <AccountSettingsRoute />
        </AccountModuleLayout>
      </Route>
    </Switch>
  </AuthWrapper>
);

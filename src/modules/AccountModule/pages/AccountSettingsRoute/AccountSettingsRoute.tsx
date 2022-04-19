import React from 'react';
import block from 'bem-cn';
import { Tabs, TabType } from '@components';
import { AccountSettingsTab } from './components/AccountSettingsTab/AccountSettingsTab';
import { PlansTab } from './components/PlansTab/PlansTab';

import './AccountSettingsRoute.scss';

const tabsItems: TabType[] = [
  {
    id: 'AccountSettingsTab',
    title: 'Accounts',
    component: AccountSettingsTab
  }
  // {
  //   id: 'PlansTab',
  //   title: 'Plans',
  //   component: PlansTab
  // }
];

const b = block('AccountSettingsRoute');

export const AccountSettingsRoute: React.FunctionComponent = () => (
  <div className={b()}>
    <div className={b('tabs')}>
      <Tabs tabs={tabsItems} />
    </div>
  </div>
);

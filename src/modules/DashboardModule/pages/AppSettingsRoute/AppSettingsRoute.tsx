import React from 'react';
import block from 'bem-cn';
import { Tabs, TabType } from '@components';
import { AppSettingsTab } from './components/AppSettingsTab/AppSettingsTab';
import { AndroidSettingsTab } from './components/AndroidSettingsTab/AndroidSettingsTab';
import { IosSettingsTab } from './components/IosSettingsTab/IosSettingsTab';
import { TestDeviceTab } from './components/TestDeviceTab/TestDeviceTab';
import { TeamTab } from './components/TeamTab/TeamTab';

import './AppSettingsRoute.scss';

const tabsItems: TabType[] = [
  {
    id: 'AppSettingsTab',
    title: 'App Settings',
    component: AppSettingsTab
  },
  {
    id: 'IosSettingsTab',
    title: 'iOS Settings',
    component: IosSettingsTab
  },
  {
    id: 'AndroidSettingsTab',
    title: 'Android Settings',
    component: AndroidSettingsTab
  }

  // {
  //   id: 'TestDeviceTab',
  //   title: 'Test device',
  //   component: TestDeviceTab
  // },
  // {
  //   id: 'TeamTab',
  //   title: 'Collabolators',
  //   component: TeamTab
  // }
];

const b = block('AppSettingsRoute');

export const AppSettingsRoute: React.FunctionComponent = () => (
  <div className={b()}>
    <div className={b('header')} />
    <div className={b('tabs')}>
      <Tabs tabs={tabsItems} />
    </div>
  </div>
);

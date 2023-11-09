import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { Tabs, TabType } from '@components';
import { AccountSettingsTab } from './components/AccountSettingsTab/AccountSettingsTab';
import { PlansTab } from './components/PlansTab/PlansTab';
import './AccountSettingsRoute.scss';

const tabsItems: TabType[] = [
  {
    id: 'settings',
    title: 'Account settings',
    component: AccountSettingsTab
  },
  {
    id: 'plans',
    title: 'Plans',
    component: PlansTab
  }
];

const b = block('AccountSettingsRoute');

export const AccountSettingsRoute: React.FC = () => {
  const { tab } = useParams<{ tab: 'settings' | 'plans' }>();

  return (
    <div className={b()}>
      <div className={b('tabs')}>
        <Tabs initialTabId={tab} tabs={tabsItems} />
      </div>
    </div>
  );
};

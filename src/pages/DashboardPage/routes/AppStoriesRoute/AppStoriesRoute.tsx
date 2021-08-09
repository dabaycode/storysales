import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { Tabs, TabType } from '@components';
import { RootState } from '../../../../store';
import { GroupsLine } from '../../../../features/groupsListFeature/containers/GroupsList/GroupsLine';
import { SettingsTab } from './components/SettingsTab/SettingsTab';
import { StoriesTab } from './components/StoriesTab/StoriesTab';
import './AppStoriesRoute.scss';

const b = block('AppStoriesRoute');

interface Props {}

const tabsItems: TabType[] = [
  {
    id: 'stories',
    title: 'Stories',
    component: StoriesTab
  },
  {
    id: 'settings',
    title: 'Settings',
    component: SettingsTab
  }
];

export const AppStoriesRoute: React.FunctionComponent<Props> = (props) => {
  const appsState = useSelector((store: RootState) => store.appManager);

  const isShowed = appsState.current !== null;

  return (
    <div className={b()}>
      <div className={b('groups')}>
        <GroupsLine />
      </div>
      <div className={b('tabs')}>
        <Tabs tabs={tabsItems} />
      </div>
    </div>
  );
};

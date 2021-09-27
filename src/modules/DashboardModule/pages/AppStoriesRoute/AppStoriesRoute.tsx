import React, { useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { Tabs, TabType } from '@components';
import { RootState } from '../../../../store';
import { GroupsLine } from '../../../../features/groups/containers/GroupsList/GroupsLine';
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
  const group = useSelector((store: RootState) => store.storiesGroup);
  const [tabs, setTabs] = useState(tabsItems);

  useEffect(() => {
    if (!group.data) {
      setTabs(tabsItems.filter((item) => item.id !== 'settings'));
    } else {
      setTabs(tabsItems);
    }
  }, [group]);

  return (
    <div className={b()}>
      <div className={b('groups')}>
        <GroupsLine />
      </div>
      <div className={b('tabs')}>
        <Tabs tabs={tabs} />
      </div>
    </div>
  );
};

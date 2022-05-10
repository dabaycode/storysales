import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { GroupsLine } from '@features/groups/containers/GroupsList/GroupsLine';
import { RootState } from '@store';
import { useTranslation } from 'react-i18next';
import { Tabs, TabType } from '@components';
import { SettingsTab } from './components/SettingsTab/SettingsTab';
import { StoriesTab } from './components/StoriesTab/StoriesTab';

import './AppStoriesRoute.scss';

const b = block('AppStoriesRoute');

interface Props {}

export const AppStoriesRoute: React.FunctionComponent<Props> = (props) => {
  const group = useSelector((store: RootState) => store.storiesGroup);

  const { t } = useTranslation();

  const tabsItems: TabType[] = [
    {
      id: 'stories',
      title: t('dashboard.stories.title'),
      component: StoriesTab
    },
    {
      id: 'settings',
      title: t('dashboard.groups.title'),
      component: SettingsTab
    }
  ];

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

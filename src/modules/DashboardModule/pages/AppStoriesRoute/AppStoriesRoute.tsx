import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { GroupsLine, LocaleSelector } from '@features';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { useGroup } from '@features/groups/hooks';
import { Tabs, TabType } from '@components';
import { SettingsTab } from './components/SettingsTab/SettingsTab';
import { StoriesTab } from './components/StoriesTab/StoriesTab';

import './AppStoriesRoute.scss';

const b = block('AppStoriesRoute');

export const AppStoriesRoute: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();

  const storiesGroup = useGroup(groupId);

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
    if (!storiesGroup) {
      setTabs(tabsItems.filter((item) => item.id !== 'settings'));
    } else {
      setTabs(tabsItems);
    }
  }, [storiesGroup]);

  return (
    <div className={b()}>
      <div className={b('groups')}>
        <GroupsLine />
      </div>
      <div className={b('tabs')}>
        <Tabs tabs={tabs} tabsLineControl={<LocaleSelector isRight theme="light" />} />
      </div>
    </div>
  );
};

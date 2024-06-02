import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { fetchGroups, GroupsLine, groupsSlice, GroupsType, LocaleSelector } from '@features';
import { useTranslation } from 'react-i18next';
import { useHistory, useParams } from 'react-router-dom';
import { useGroup } from '@features/groups/hooks';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { Tabs, TabType } from '@components';
import { GroupSettingsTab, GroupStoriesTab } from '../../components';

import './AppStoriesRoute.scss';

const b = block('AppStoriesRoute');

export const AppStoriesRoute: React.FC = () => {
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const groupsList = useSelector((store: RootState) => store.groups);
  const storiesGroup = useGroup(groupId, GroupsType.GROUP);
  const dispatch = useAppDispatch();
  const history = useHistory();

  const { t } = useTranslation();

  const tabsItems: TabType[] = [
    {
      id: 'stories',
      title: t('dashboard.stories.title'),
      component: GroupStoriesTab,
      props: {
        type: GroupsType.GROUP
      }
    },
    {
      id: 'settings',
      title: t('dashboard.groups.title'),
      component: GroupSettingsTab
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

  const dashboardRiderectLink = `/dashboard/${appId}/stories/${groupsList.groups.length ? groupsList.groups[0].id : ''
    }`;

  const handleGroupsLoad = (id: string) => {
    dispatch(fetchGroups({ appId: id }));
  };

  const handleGroupSelect = (id: string) => {
    history.push(`/dashboard/${appId}/stories/${id}`);

    dispatch(groupsSlice.actions.select(id));
  };
  return (
    <div className={b()}>
      <div className={b('groups')}>
        <GroupsLine
          currentAppId={groupsList.appId ?? undefined}
          groups={groupsList.groups}
          loadStatus={groupsList.status}
          redirectLink={dashboardRiderectLink}
          onLoad={handleGroupsLoad}
          onSelect={handleGroupSelect}
        />
      </div>
      <div className={b('tabs')}>
        <Tabs tabs={tabs} tabsLineControl={<LocaleSelector isRight theme="light" />} />
      </div>
    </div>
  );
};

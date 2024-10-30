import React, { useEffect, useMemo, useState } from 'react';
import block from 'bem-cn';
import { fetchGroups, GroupsLine, groupsSlice, GroupsType, LocaleSelector } from '@features';
import { useTranslation } from 'react-i18next';
import { useHistory, useParams } from 'react-router-dom';
import { useGroup } from '@features/groups/hooks';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { IconWarning, Tabs, TabType, Tooltip } from '@components';
import { getStoriesFlattenedArr } from '@utils';
import { GroupSettingsTab, GroupStoriesTab } from '../../components';

import './AppStoriesRoute.scss';

const b = block('AppStoriesRoute');

export const AppStoriesRoute: React.FC = () => {
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const groupsList = useSelector((store: RootState) => store.groups);
  const storiesGroup = useGroup(groupId, GroupsType.GROUP);
  const dispatch = useAppDispatch();
  const history = useHistory();
  const stories = useSelector((store: RootState) => store.stories);
  const appLocalizations = useSelector(
    (store: RootState) => store.appManager.current?.appLocalization.languages
  );
  const appLocalizationsArr = appLocalizations?.map((item: any) => item.shortName);
  const [unpublishedStoriesCount, setUnpublishedStoriesCount] = useState(0);
  const [unpublishedLocales, setUnpublishedLocales] = useState<
    {
      id: string;
      title: string;
    }[]
  >([]);

  useEffect(() => {
    const storiesArr = getStoriesFlattenedArr(stories.stories);
    let count = 0;
    const locales: string[] = [];

    storiesArr.forEach((story) => {
      for (const locale in story.storyData) {
        if (story.storyData[locale].history?.story_data && appLocalizationsArr?.includes(locale)) {
          count += 1;
          locales.push(locale);
        }
      }
    });

    setUnpublishedLocales(
      locales
        .filter((item, index) => locales.indexOf(item) === index)
        .map((item) => ({ id: item, title: t(`locales.${item}`) }))
    );
    setUnpublishedStoriesCount(count);
  }, [stories]);

  const { t } = useTranslation();

  const dashboardRiderectLink = useMemo(
    () => `/dashboard/${appId}/stories/${groupsList.groups.length ? groupsList.groups[0].id : ''}`,
    [appId, groupsList.groups]
  );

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
        <Tabs
          tabs={tabs}
          tabsLineControl={
            <div className={b('tabsControl')}>
              {unpublishedStoriesCount > 0 && (
                <Tooltip
                  id="unpublished-stories-tooltip"
                  text={`${t(
                    'dashboard.stories.youHaveUnpublishedChangesText'
                  )} ${unpublishedLocales.map((locale) => locale.title).join(', ')}`}
                >
                  <div className={b('unpublishedStories')} id="unpublished-stories-tooltip">
                    <IconWarning className={b('unpublishedStoriesIcon')} /> (
                    {unpublishedStoriesCount} {t('dashboard.stories.stories')})
                  </div>
                </Tooltip>
              )}

              <LocaleSelector
                isRight
                localesWithWarning={unpublishedLocales.map((locale) => locale.id)}
                theme="light"
              />
            </div>
          }
        />
      </div>
    </div>
  );
};

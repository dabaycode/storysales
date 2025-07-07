import React, { useCallback, useEffect, useMemo, useState } from 'react';
import block from 'bem-cn';
import {
  CreateWidgetModal,
  fetchCreateGroup,
  fetchGroups,
  GroupCategoriesLine,
  GroupsLine,
  groupsSlice,
  LocaleSelector,
  StoriesGroup
} from '@features';
import { GroupsType, GroupTypeAlias } from '@features/groups/types';
import { useTranslation } from 'react-i18next';
import { useHistory, useParams } from 'react-router-dom';
import { useGetGroupLastPosition } from '@features/groups/hooks';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { useGetCurrentGroupType } from '@hooks';
import { IconWarning, Tabs, TabType, Tooltip } from '@components';
import { getStoriesFlattenedArr } from '@utils';
import {
  GroupSettingsTab,
  GroupStoriesTab,
  WidgetSettingsTab,
  WidgetStyleTabSelector
} from '../../components';

import './AppStoriesRoute.scss';

const b = block('AppStoriesRoute');

const groupTypeToAlias = {
  [GroupsType.PARENT_GROUP]: GroupTypeAlias.HIGHLIGHTS,
  [GroupsType.CAROUSEL]: GroupTypeAlias.CAROUSEL,
  [GroupsType.PREVIEW_WIDGET]: GroupTypeAlias.POPVIDEO
};

export const AppStoriesRoute: React.FC = () => {
  const { appId, groupId, groupType, parentGroupId } = useParams<{
    appId: string;
    groupId?: string;
    groupType: GroupTypeAlias;
    parentGroupId: string;
  }>();

  const currentGroupType = useGetCurrentGroupType({
    groupType,
    groupId,
    parentGroupId
  });

  const groupsList = useSelector((store: RootState) => store.groups);
  const dispatch = useAppDispatch();
  const history = useHistory();
  const stories = useSelector((store: RootState) => store.stories);
  const appLocalizations = useSelector(
    (store: RootState) => store.appManager.current?.appLocalization.languages
  );
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);
  const appLocalizationsArr = appLocalizations?.map((item: any) => item.shortName);
  const [unpublishedStoriesCount, setUnpublishedStoriesCount] = useState(0);
  const [unpublishedLocales, setUnpublishedLocales] = useState<
    {
      id: string;
      title: string;
    }[]
  >([]);
  const [isAddWidgetModalOpen, setIsAddWisgetModalOpen] = useState(false);

  const lastParentGroupPosition = useGetGroupLastPosition(GroupsType.PARENT_GROUP);
  const lastCarouselGroupPosition = useGetGroupLastPosition(GroupsType.CAROUSEL);
  const lastPreviewWidgetGroupPosition = useGetGroupLastPosition(GroupsType.PREVIEW_WIDGET);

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

  const tabsItems: TabType[] = useMemo(() => {
    const tabs = [
      {
        id: 'stories',
        title: t('dashboard.stories.title'),
        component: GroupStoriesTab,
        props: {
          type: currentGroupType
        }
      }
    ];

    if (currentGroupType === GroupsType.PARENT_GROUP && parentGroupId && groupId) {
      tabs.push({
        id: 'settings',
        title: t('dashboard.groups.title'),
        component: GroupSettingsTab,
        props: {
          type: currentGroupType
        }
      });
    }

    tabs.push({
      id: 'widget-settings',
      title: t('dashboard.widgets.title'),
      component: WidgetSettingsTab,
      props: {
        type: currentGroupType
      }
    });

    tabs.push({
      id: 'widget-styles',
      title: t('dashboard.widgets.styles.title'),
      component: WidgetStyleTabSelector,
      props: {
        type: currentGroupType
      }
    });

    return tabs;
  }, [currentGroupType, t, parentGroupId, groupId]);

  const [tabs, setTabs] = useState(tabsItems);

  useEffect(() => {
    setTabs(tabsItems);
  }, [tabsItems]);

  // useEffect(() => {
  //   if (!storiesGroup) {
  //     setTabs(tabsItems.filter((item) => item.id !== 'settings'));
  //   } else {
  //     setTabs(tabsItems);
  //   }
  // }, [storiesGroup]);

  const handleGroupsLoad = (id: string) => {
    dispatch(fetchGroups({ appId: id }));
  };

  const handleGroupSelect = (id: string) => {
    if (currentGroupType === GroupsType.PARENT_GROUP) {
      history.push(`/dashboard/${appId}/highlights/${parentGroupId}/${id}`);
    } else {
      history.push(`/dashboard/${appId}`);
    }

    dispatch(groupsSlice.actions.select(id));
  };

  const handleHighLevelGroupSelect = (group: StoriesGroup) => {
    const alias = groupTypeToAlias[group.type as keyof typeof groupTypeToAlias];
    history.push(`/dashboard/${appId}/${alias}/${group.id}`);
  };

  const getGroupTitle = useCallback(
    (groupTypeToTitle: string) => {
      if (groupTypeToTitle === GroupsType.PARENT_GROUP) {
        return `${t('dashboard.modals.addNewApp.highlights')} #${lastParentGroupPosition + 1}`;
      }
      if (groupTypeToTitle === GroupsType.CAROUSEL) {
        return `${t('dashboard.modals.addNewApp.carousel')} #${lastCarouselGroupPosition + 1}`;
      }
      if (groupTypeToTitle === GroupsType.PREVIEW_WIDGET) {
        return `${t('dashboard.modals.addNewApp.popVideo')} #${lastPreviewWidgetGroupPosition + 1}`;
      }
      return '';
    },
    [t, lastCarouselGroupPosition, lastParentGroupPosition, lastPreviewWidgetGroupPosition]
  );

  const handleCreateWidget = useCallback(
    (selectedGroupType: GroupsType) => {
      let position = 1;
      if (selectedGroupType === GroupsType.PARENT_GROUP) {
        position = lastParentGroupPosition + 1;
      } else if (selectedGroupType === GroupsType.CAROUSEL) {
        position = lastCarouselGroupPosition + 1;
      } else if (selectedGroupType === GroupsType.PREVIEW_WIDGET) {
        position = lastPreviewWidgetGroupPosition + 1;
      }

      dispatch(
        fetchCreateGroup({
          name: getGroupTitle(selectedGroupType),
          image: null,
          appId,
          type: selectedGroupType,
          position
        })
      )
        .then((result: any) => {
          setIsAddWisgetModalOpen(false);
          if (result.payload) {
            const alias = groupTypeToAlias[selectedGroupType as keyof typeof groupTypeToAlias];
            history.push(`/dashboard/${appId}/${alias}/${result.payload}`);
            dispatch(groupsSlice.actions.selectHighLevelGroup(result.payload));
          }
        })
        .catch(() => {
          setIsAddWisgetModalOpen(false);
        });
    },
    [
      appId,
      dispatch,
      history,
      lastCarouselGroupPosition,
      lastParentGroupPosition,
      lastPreviewWidgetGroupPosition
    ]
  );

  const handleAddWidget = () => {
    setIsAddWisgetModalOpen(true);
  };

  useEffect(() => {
    if (currentGroupType === GroupsType.PARENT_GROUP && parentGroupId) {
      dispatch(groupsSlice.actions.selectHighLevelGroup(parentGroupId));
    }
  }, [currentGroupType, parentGroupId, dispatch]);

  useEffect(() => {
    if (groupsList.status !== 'loaded') {
      return;
    }

    if (!currentGroupType) {
      const firstGroup = groupsList.groups.find(
        (group) =>
          group.type !== GroupsType.GROUP &&
          group.type !== GroupsType.ONBOARDING &&
          group.type !== GroupsType.TEMPLATE
      );

      if (
        firstGroup &&
        firstGroup.type !== GroupsType.GROUP &&
        firstGroup.type !== GroupsType.ONBOARDING &&
        firstGroup.type !== GroupsType.TEMPLATE
      ) {
        history.push(
          `/dashboard/${appId}/${groupTypeToAlias[firstGroup.type as keyof typeof groupTypeToAlias]
          }/${firstGroup.id}`
        );
      }
    }

    if (currentGroupType === GroupsType.PARENT_GROUP) {
      if (!parentGroupId) {
        const firstParentGroup = groupsList.groups.find(
          (group) => group.type === GroupsType.PARENT_GROUP
        );

        if (firstParentGroup) {
          history.push(`/dashboard/${appId}/highlights/${firstParentGroup.id}`);
        }
      } else if (!groupId) {
        const groups = groupsList.groups.filter((group) => group.parentGroupId === parentGroupId);

        if (groups.length > 0) {
          history.push(
            `/dashboard/${appId}/${groupTypeToAlias[currentGroupType as keyof typeof groupTypeToAlias]
            }/${parentGroupId}/${groups[0].id}`
          );
        }
      }
    }

    if (currentGroupType === GroupsType.CAROUSEL && !parentGroupId) {
      const carouselGroups = groupsList.groups.filter(
        (group) => group.type === GroupsType.CAROUSEL
      );

      // Проверяем, находимся ли мы уже на одной из carousel групп
      const currentCarouselGroup = carouselGroups.find((group) => group.id === groupId);

      // Только перенаправляем если группа не указана в URL или не найдена и есть доступные группы
      if (carouselGroups.length > 0 && !groupId) {
        history.push(`/dashboard/${appId}/carousel/${carouselGroups[0].id}`);
      }
    }

    if (currentGroupType === GroupsType.PREVIEW_WIDGET && !parentGroupId) {
      const previewWidgetGroups = groupsList.groups.filter(
        (group) => group.type === GroupsType.PREVIEW_WIDGET
      );

      // Проверяем, находимся ли мы уже на одной из preview widget групп
      const currentPreviewWidgetGroup = previewWidgetGroups.find((group) => group.id === groupId);

      // Только перенаправляем если группа не указана в URL или не найдена и есть доступные группы
      if (previewWidgetGroups.length > 0 && !groupId) {
        history.push(`/dashboard/${appId}/popvideo/${previewWidgetGroups[0].id}`);
      }
    }
  }, [groupId, parentGroupId, groupType, currentGroupType, groupsList, history, appId]);

  useEffect(() => {
    if (
      groupsList.status === 'idle' ||
      (!groupsList.groups.length &&
        groupsList.status !== 'loaded' &&
        groupsList.status !== 'pending') ||
      (currentLocale && groupsList.status === 'loaded' && !groupsList.groups.length)
    ) {
      handleGroupsLoad(appId);
    }
  }, [groupsList.status, groupsList.groups.length, parentGroupId, appId, currentLocale]);

  return (
    <div className={b()}>
      <div className={b('categories')}>
        <GroupCategoriesLine
          groups={groupsList.groups.filter((group) => group.type !== GroupsType.GROUP)}
          loadStatus={groupsList.status}
          selectedGroupId={parentGroupId ?? groupId}
          onAddWidget={handleAddWidget}
          onSelect={handleHighLevelGroupSelect}
        />
      </div>
      {currentGroupType === GroupsType.PARENT_GROUP && parentGroupId && (
        <div className={b('groups')}>
          <GroupsLine
            currentAppId={groupsList.appId ?? undefined}
            groups={groupsList.groups.filter(
              (group) => group.type === GroupsType.GROUP && group.parentGroupId === parentGroupId
            )}
            loadStatus={groupsList.status}
            parentGroupId={parentGroupId}
            onSelect={handleGroupSelect}
          />
        </div>
      )}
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
      <CreateWidgetModal
        isOpen={isAddWidgetModalOpen}
        onClose={() => setIsAddWisgetModalOpen(false)}
        onCreate={handleCreateWidget}
      />
    </div>
  );
};

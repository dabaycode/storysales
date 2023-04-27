import React, { useEffect, useState } from 'react';
import './InteractionsTab.scss';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import {
  storiesAnalyticsGroupSlice,
  fetchAnalyticsStoriesGroup,
  fetchAnalyticsStory,
  StoryAnalyticsCard,
  StoryAnalyticsModal
} from '@features';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import { StoryMock } from '@mocks';

const b = block('InteractionsTab');
const d = block('DashboardStories');

export const InteractionsTab = () => {
  const dispatch = useAppDispatch();

  const { appId, groupId } = useParams<{ appId: string; groupId?: string }>();

  const groupData = useSelector((store: RootState) => store.storiesAnalyticsGroup.data);
  const loadStatus = useSelector((store: RootState) => store.storiesAnalyticsGroup.status);
  const storyLoadStatus = useSelector(
    (store: RootState) => store.storiesAnalyticsGroup.storyStatus
  );
  const appsState = useSelector((store: RootState) => store.appManager);
  const range = useSelector((store: RootState) => store.storiesAnalyticsGroup.range);

  const { t } = useTranslation();

  const [isMoreOpen, setMoreOpen] = useState<boolean>(false);

  const handleMoreOpen = (storyId: string) => {
    setMoreOpen(true);

    if (groupData && groupData.stories.length) {
      if (appId && groupId && groupId !== 'all') {
        dispatch(fetchAnalyticsStory({ appId, groupId, storyId }));
      }
    }
  };

  const handleMoreClose = () => {
    setMoreOpen(false);
    dispatch(storiesAnalyticsGroupSlice.actions.setCurrentStory(null));
  };

  useEffect(() => {
    if (
      appId &&
      groupId &&
      groupId !== 'all' &&
      range.from &&
      range.to &&
      appsState.status === 'loaded'
    ) {
      dispatch(fetchAnalyticsStoriesGroup({ appId, groupId, range }));
    }
  }, [appId, dispatch, groupId, range, appsState]);

  return (
    <div className={b()}>
      {loadStatus === 'pending' ? (
        <div className={b('stories')}>
          {Array.from(Array(4)).map(() => (
            <StoryAnalyticsCard isLoading story={StoryMock} />
          ))}
        </div>
      ) : (
        <>
          {groupData && groupData.stories.length ? (
            <>
              <div className={b('stories')}>
                {[...groupData.stories]
                  .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
                  .map((story) => (
                    <StoryAnalyticsCard story={story} onOpenModal={handleMoreOpen} />
                  ))}
              </div>

              <StoryAnalyticsModal
                isOpen={isMoreOpen}
                loadStatus={storyLoadStatus}
                onClose={handleMoreClose}
              />
            </>
          ) : (
            <div className={b('stories')}>
              <div className={cn(d('storyItem').toString(), b('storyItem').toString())}>
                <div className={b('emptyStory')}>
                  <p className={b('emptyStoryTitle')}>{t('dashboard.analitycs.groups.noData')}</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

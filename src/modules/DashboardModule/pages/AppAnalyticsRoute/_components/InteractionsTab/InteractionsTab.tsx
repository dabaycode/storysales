import React, { useEffect, useState } from 'react';
import './InteractionsTab.scss';
import block from 'bem-cn';
import { useParams, NavLink } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import {
  storiesAnalyticsGroupSlice,
  fetchAnalyticsStoriesGroup,
  fetchAnalyticsStory
} from '@features';
import { ErrorBoundary } from 'react-error-boundary';
import { StoryRenderingFallback } from '@features/stories/components/StoryRenderingFallback/StoryRenderingFallback';
import StoryPreview from '@features/stories/components/StoryPreview/StoryPreview';
import { StoryAnalitycsModal } from '@features/storiesAnalyticsFeature/containers/StoryAnalitycsModal/StoryAnalitycsModal';
import Skeleton from 'react-loading-skeleton';
import { DateTime } from 'luxon';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import { IconChartFresh } from '@components';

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
  const appLoadStatus = appsState.status;

  const groups = useSelector((store: RootState) => store.groupsList.groups);
  const groupStatus = useSelector((store: RootState) => store.groupsList.status);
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
      {appLoadStatus === 'pending' || groupStatus === 'pending' ? (
        <div className={b('controls')}>
          <Skeleton height={48} style={{ borderRadius: 12, marginRight: 12 }} width={133} />

          <Skeleton height={48} style={{ borderRadius: 12, marginRight: 12 }} width={133} />

          <Skeleton height={48} style={{ borderRadius: 12, marginRight: 12 }} width={133} />

          <Skeleton height={48} style={{ borderRadius: 12, marginRight: 12 }} width={133} />
        </div>
      ) : (
        <>
          {groupData ? (
            <>
              <div className={b('controls')}>
                {groups.map((group) => (
                  <NavLink
                    activeClassName={b('controlItem', { background: 'pink' })}
                    className={b('controlItem', {
                      marginRight: true
                    })}
                    to={`/dashboard/${appId}/analytics/${group.id}`}
                  >
                    <img className={b('groupImg')} src={group.image} />
                    <p className={b('groupTitle')}>{group.title}</p>
                  </NavLink>
                ))}
              </div>
            </>
          ) : null}
        </>
      )}

      {loadStatus === 'pending' ? (
        <div className={b('stories')}>
          <div className={cn(d('storyItem').toString(), b('storyItem').toString())}>
            <Skeleton height={416} style={{ borderRadius: 12 }} width={234} />
          </div>

          <div className={cn(d('storyItem').toString(), b('storyItem').toString())}>
            <Skeleton height={416} style={{ borderRadius: 12 }} width={234} />
          </div>

          <div className={cn(d('storyItem').toString(), b('storyItem').toString())}>
            <Skeleton height={416} style={{ borderRadius: 12 }} width={234} />
          </div>

          <div className={cn(d('storyItem').toString(), b('storyItem').toString())}>
            <Skeleton height={416} style={{ borderRadius: 12 }} width={234} />
          </div>
        </div>
      ) : (
        <>
          {groupData && groupData.stories.length ? (
            <>
              <div className={b('stories')}>
                {[...groupData.stories]
                  .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
                  .map((story) => (
                    <div
                      className={cn(d('storyItem').toString(), b('storyItem').toString())}
                      key={story.id}
                    >
                      <div className={d('story')}>
                        <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                          <StoryPreview dashboardVariant story={story} />
                        </ErrorBoundary>

                        <div className={b('storyStat')}>
                          <div className={b('storyStatGeneral')}>
                            <div className={b('storyStatGeneralItem')}>
                              <p className={b('storyStatGeneralItemTitle')}>
                                {t('dashboard.analitycs.interactions')}
                              </p>
                              <p className={b('storyStatGeneralItemNumber')}>
                                {story.statistic?.actions || 0}
                              </p>
                              <p className={b('storyStatGeneralItemDesc')}>
                                {t('dashboard.analitycs.actions')}
                              </p>
                            </div>

                            <div className={b('storyStatGeneralItem')}>
                              <p className={b('storyStatGeneralItemTitle')}>
                                {t('dashboard.analitycs.statistics')}
                              </p>
                              <p className={b('storyStatGeneralItemNumber')}>
                                {story.statistic?.views || 0}
                              </p>
                              <p className={b('storyStatGeneralItemDesc')}>
                                {t('dashboard.analitycs.views')}
                              </p>
                            </div>
                          </div>

                          <div className={b('storyStatButtonContainer')}>
                            <button
                              className={b('storyStatButton')}
                              onClick={() => handleMoreOpen(story.id)}
                            >
                              <IconChartFresh className={b('storyStatButtonIcon')} />
                              <span className={b('storyStatButtonText')}>
                                {t('dashboard.analitycs.more')}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className={d('storyParams')}>
                        <div className={d('storyParamsItem')}>
                          {DateTime.fromISO(story.createdAt)
                            .toLocaleString({
                              day: 'numeric',
                              month: 'numeric',
                              year: '2-digit'
                            })
                            .replaceAll('/', '.')}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              <StoryAnalitycsModal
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

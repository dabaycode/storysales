import React, { useEffect, useState } from 'react';
import './InteractionsTab.scss';
import block from 'bem-cn';
import { useParams, Link } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { storiesAnalyticsGroupSlice, fetchAnalyticsStoriesGroup } from '@features';
import { ErrorBoundary } from 'react-error-boundary';
import { StoryRenderingFallback } from '@features/stories/components/StoryRenderingFallback/StoryRenderingFallback';
import StoryPreview from '@features/stories/components/StoryPreview/StoryPreview';
import { StoryAnalitycsModal } from '@features/storiesAnalyticsFeature/containers/StoryAnalitycsModal/StoryAnalitycsModal';
import { IconChart } from '@components';

const b = block('InteractionsTab');

export const InteractionsTab = () => {
  const dispatch = useAppDispatch();

  const { appId, groupId } = useParams<{ appId: string; groupId?: string }>();

  const groupData = useSelector((store: RootState) => store.storiesAnalyticsGroup.data);
  const loadStatus = useSelector((store: RootState) => store.storiesAnalyticsGroup.status);

  const groups = useSelector((store: RootState) => store.groupsList.groups);

  const [isMoreOpen, setMoreOpen] = useState<boolean>(false);

  const handleMoreOpen = (storyId: string) => {
    setMoreOpen(true);

    if (groupData && groupData.stories.length) {
      dispatch(
        storiesAnalyticsGroupSlice.actions.setCurrentStory(
          groupData.stories.filter((item) => item.id === storyId)[0]
        )
      );
    }
  };

  const handleMoreClose = () => {
    setMoreOpen(false);
    dispatch(storiesAnalyticsGroupSlice.actions.setCurrentStory(null));
  };

  useEffect(() => {
    if (appId && groupId) {
      dispatch(fetchAnalyticsStoriesGroup({ appId, groupId }));
    }
  }, [appId, dispatch, groupId]);

  return (
    <div className={b()}>
      {loadStatus === 'pending' ? (
        <p>Loading...</p>
      ) : (
        <>
          {groupData ? (
            <>
              <div className={b('controls')}>
                <Link
                  className={b('controlItem', { border: 'pink', marginRight: true })}
                  to={`/dashboard/${appId}/analytics`}
                >
                  All
                </Link>

                {groups.map((group) => (
                  <Link
                    className={b('controlItem', {
                      border: group.id === groupData.id ? 'pink' : 'none',
                      marginRight: true
                    })}
                    to={`/dashboard/${appId}/analytics/${group.id}`}
                  >
                    <img className={b('groupImg')} src={group.image} />
                    <p className={b('groupTitle')}>{group.title}</p>
                  </Link>
                ))}
              </div>

              {groupData.stories.length ? (
                <>
                  <div className={b('stories')}>
                    {[...groupData.stories]
                      .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
                      .map((story) => (
                        <div className={b('story')} key={story.id}>
                          <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                            <StoryPreview
                              className={b('storyScope')}
                              dashboardVariant
                              story={story}
                            />
                          </ErrorBoundary>

                          <div className={b('storyStat')}>
                            <div className={b('storyStatGeneral')}>
                              <div className={b('storyStatGeneralItem')}>
                                <p className={b('storyStatGeneralItemTitle')}>Interactions</p>
                                <p className={b('storyStatGeneralItemNumber')}>0</p>
                                <p className={b('storyStatGeneralItemDesc')}>actions</p>
                              </div>

                              <div className={b('storyStatGeneralItem')}>
                                <p className={b('storyStatGeneralItemTitle')}>Statistics</p>
                                <p className={b('storyStatGeneralItemNumber')}>0</p>
                                <p className={b('storyStatGeneralItemDesc')}>views</p>
                              </div>
                            </div>

                            <div className={b('storyStatButtonContainer')}>
                              <button
                                className={b('storyStatButton')}
                                onClick={() => handleMoreOpen(story.id)}
                              >
                                <IconChart className={b('storyStatButtonIcon')} />
                                <span className={b('storyStatButtonText')}>More</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>

                  <StoryAnalitycsModal isOpen={isMoreOpen} onClose={handleMoreClose} />
                </>
              ) : (
                <p style={{ paddingTop: '16px' }}>No stories to display</p>
              )}
            </>
          ) : (
            <p>No stories to display</p>
          )}
        </>
      )}
    </div>
  );
};

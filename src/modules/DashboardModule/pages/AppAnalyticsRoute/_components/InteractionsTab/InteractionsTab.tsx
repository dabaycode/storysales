import React, { useEffect, useState } from 'react';
import './InteractionsTab.scss';
import block from 'bem-cn';
import { useParams, NavLink } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { storiesAnalyticsGroupSlice, fetchAnalyticsStoriesGroup, Story } from '@features';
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
  const [stories, setStories] = useState<Story[]>([]);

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
    if (appId && groupId && groupId !== 'all') {
      dispatch(fetchAnalyticsStoriesGroup({ appId, groupId }));
    }
  }, [appId, dispatch, groupId]);

  // useEffect(() => {
  //   if (groupData && groupData.stories && groupId !== 'all') {
  //     setStories(groupData.stories);
  //   }

  //   // else if (groupId === 'all' && groups) {
  //   //   const storiesAll: Story[] = [];

  //   //   groups.forEach((group) => {
  //   //     storiesAll.concat(group.stories);
  //   //   });
  //   // }
  // }, [groupData, groupId]);

  return (
    <div className={b()}>
      {groupData ? (
        <>
          <div className={b('controls')}>
            <NavLink
              className={b('controlItem', { marginRight: true })}
              to={`/dashboard/${appId}/analytics`}
            >
              All
            </NavLink>

            {groups.map((group) => (
              <NavLink
                activeClassName={b('controlItem_border_pink')}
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

      {loadStatus === 'pending' ? (
        <p style={{ paddingTop: '16px' }}>Loading...</p>
      ) : (
        <>
          {groupData && groupData.stories.length ? (
            <>
              <div className={b('stories')}>
                {[...groupData.stories]
                  .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
                  .map((story) => (
                    <div className={b('story')} key={story.id}>
                      <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                        <StoryPreview className={b('storyScope')} dashboardVariant story={story} />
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
      )}
    </div>
  );
};

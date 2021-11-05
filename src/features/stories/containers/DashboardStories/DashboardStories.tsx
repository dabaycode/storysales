import React from 'react';
import block from 'bem-cn';
import { ErrorBoundary } from 'react-error-boundary';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { Icon } from '@components';
import AddStory from '../AddStory/AddStory';
import StoryPreview from '../../components/StoryPreview/StoryPreview';
import { useFetchStories } from '../../hooks';
import './DashboardStories.scss';
import { fetchRemoveStory, fetchUpdateStoryStatus } from '../../storiesSlice';
import { StoryStatus } from '../../types';
import { StoryRenderingFallback } from '../../components/StoryRenderingFallback/StoryRenderingFallback';

const b = block('DashboardStories');

function ErrorFallback() {
  return <div role="alert">Story error rendering</div>;
}

export const DashboardStories: React.FunctionComponent = () => {
  useFetchStories();
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const filter = useSelector((state: RootState) => state.stories.filter);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();

  const handleRemove = (storyId: string) => () => {
    dispatch(fetchRemoveStory({ appId, groupId, storyId }));
  };

  const handlePublish = (storyId: string) => () => {
    dispatch(fetchUpdateStoryStatus({ appId, groupId, storyId, status: StoryStatus.ACTIVE }));
  };

  const handleDePublish = (storyId: string) => () => {
    dispatch(fetchUpdateStoryStatus({ appId, groupId, storyId, status: StoryStatus.DRAFT }));
  };

  return (
    <ul className={b()}>
      {Object.values(stories)
        .filter((story) => story.status === filter)
        .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
        .map((story) => (
          <li className={b('story')} key={story.id}>
            <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
              <StoryPreview dashboardVariant story={story} />
            </ErrorBoundary>
            <div className={b('overlay')}>
              <div className={b('mainButtons')}>
                <Link
                  className={b('btn')}
                  to={{
                    pathname: `/editor/${appId}/${groupId}`,
                    state: { story: story.id }
                  }}
                >
                  <Icon className={b('btn-icon').toString()} name="edit" />
                  Open in editor
                </Link>
                {filter === StoryStatus.DRAFT && (
                  <button className={b('btn')} onClick={handlePublish(story.id)}>
                    <Icon className={b('btn-icon').toString()} name="upload" />
                    Publish
                  </button>
                )}
                {/* {filter === StoryStatus.ACTIVE && ( */}
                {/*  <button className={b('btn')}> */}
                {/*    <Icon className={b('btn-icon').toString()} name="upload" /> */}
                {/*    Analytics */}
                {/*  </button> */}
                {/* )} */}
              </div>
              <div className={b('toolBar')}>
                <button className={b('removeBtn')} onClick={handleRemove(story.id)}>
                  <Icon className={b('btn-icon', { single: true }).toString()} name="delete" />
                </button>
                {filter === StoryStatus.ACTIVE && (
                  <button className={b('btn')} onClick={handleDePublish(story.id)}>
                    <Icon className={b('btn-icon').toString()} name="upload" />
                    Remove from publish
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      <li className={b('story')}>
        <AddStory />
      </li>
    </ul>
  );
};

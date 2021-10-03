import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { RootState } from '@store';
import AddStory from '../AddStory/AddStory';
import StoryPreview from '../StoryPreview/StoryPreview';
import { useFetchStories } from '../../hooks';
import './DashboardStories.scss';

const b = block('DashboardStories');

export const DashboardStories: React.FunctionComponent = () => {
  useFetchStories();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const filter = useSelector((state: RootState) => state.stories.filter);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();

  return (
    <ul className={b()}>
      {Object.values(stories)
        .filter((story) => story.status === filter)
        .map((story) => (
          <li className={b('story')} key={story.id}>
            <StoryPreview story={story} />
            <div className={b('overlay')}>
              {story.id}
              <Link
                to={{
                  pathname: `/editor/${appId}/${groupId}`,
                  state: { story: story.id }
                }}
              >
                Open in editor
              </Link>
            </div>
          </li>
        ))}
      <li className={b('story')}>
        <AddStory />
      </li>
    </ul>
  );
};

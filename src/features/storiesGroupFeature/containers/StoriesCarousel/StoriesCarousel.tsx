import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import block from 'bem-cn';
import { fetchCreateStory } from '@features';
import { RootState, useAppDispatch } from '../../../../store';
import { StoryStatus } from '../../../editorFeature/editorSlice';
import './StoriesCarousel.scss';
import AddStory from '../../../editorFeature/containers/StoriesGroup/_components/AddStory/AddStory';

const b = block('StoriesCarousel');

interface Props {
  status: StoryStatus;
}

export const StoriesCarousel: React.FunctionComponent<Props> = (props) => {
  const { status } = props;
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.storiesGroup.data?.stories);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();

  const handleCreateStory = () => {
    dispatch(fetchCreateStory({ appId, groupId }));
  };

  return (
    <ul className={b()}>
      {stories
        ?.filter((story) => story.status === status)
        .map((story) => (
          <li className={b('story')}>
            {story.id}
            <Link to={`/editor/${appId}/${groupId}/${story.id}`}>Open in editor</Link>
          </li>
        ))}
      <li className={b('story')}>
        <AddStory
          onClick={handleCreateStory}
          // buttons={[
          //   {
          //     icon: 'blank',
          //     title: 'Blank story',
          //     onClick: () => {}
          //   },
          //   {
          //     icon: 'image',
          //     title: 'Upload image',
          //     onClick: () => {}
          //   }
          // ]}
        />
      </li>
    </ul>
  );
};

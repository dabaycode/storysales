import React from 'react';
import { useSelector } from 'react-redux';
import block from 'bem-cn';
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

  return (
    <ul className={b()}>
      {stories
        ?.filter((story) => story.status === status)
        .map((story) => (
          <li className={b('story')}>{story.id}</li>
        ))}
      <li className={b('story')}>
        <AddStory
          onClick={() => {}}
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

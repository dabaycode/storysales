import React from 'react';
import block from 'bem-cn';
import './StoriesTab.scss';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../store';
import { StoriesCarousel } from '../../../../../../features/storiesGroupFeature/containers/StoriesCarousel/StoriesCarousel';
import { StoryStatus } from '../../../../../../features/editorFeature/editorSlice';

const b = block('StoriesTab');

export const StoriesTab: React.FunctionComponent = () => {
  const [currentStatus, setStatus] = React.useState<StoryStatus>(StoryStatus.DRAFT);
  const handleSetStatus = (status: StoryStatus) => () => setStatus(status);

  const storiesGroupState = useSelector((state: RootState) => state.storiesGroup);

  if (!storiesGroupState.data) {
    return null;
  }
  const storiesGroup = storiesGroupState.data;

  return (
    <div className={b()}>
      <div className={b('header')}>
        <div className={b('title')}>
          <b>{storiesGroup.name}:</b>
          {storiesGroup.stories.length} Stories
        </div>
        <div className={b('filters')}>
          <button onClick={handleSetStatus(StoryStatus.DRAFT)}>Draft</button>
          <button onClick={handleSetStatus(StoryStatus.ACTIVE)}>Active</button>
          <button onClick={handleSetStatus(StoryStatus.INACTIVE)}>Inactive</button>
        </div>
        <div className={b('lang')} />
      </div>
      <div className={b('carousel')}>
        <StoriesCarousel status={currentStatus} />
      </div>
    </div>
  );
};

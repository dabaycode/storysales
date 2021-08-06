import React from 'react';
import block from 'bem-cn';
import './StoriesTab.scss';
import { useSelector } from 'react-redux';
import { ButtonsGroup } from '@components';
import { RootState } from '../../../../../../store';
import { StoriesCarousel } from '../../../../../../features/storiesGroupFeature/containers/StoriesCarousel/StoriesCarousel';
import { StoryStatus } from '../../../../../../features/editorFeature/editorSlice';

const b = block('StoriesTab');

export const StoriesTab: React.FunctionComponent = () => {
  const [currentStatus, setStatus] = React.useState<StoryStatus>(StoryStatus.DRAFT);
  const handleSetStatus = (status: StoryStatus) => setStatus(status);

  const storiesGroupState = useSelector((state: RootState) => state.storiesGroup);

  if (!storiesGroupState.data) {
    return null;
  }
  const storiesGroup = storiesGroupState.data;

  return (
    <div className={b()}>
      <div className={b('header')}>
        <div className={b('title')}>
          <b>{storiesGroup.name}:</b> {storiesGroup.stories.length} Stories
        </div>
        <div className={b('filters')}>
          <ButtonsGroup
            current={currentStatus}
            items={[
              {
                id: StoryStatus.DRAFT,
                title: 'Draft'
              },
              {
                id: StoryStatus.ACTIVE,
                title: 'Active'
              },
              {
                id: StoryStatus.INACTIVE,
                title: 'Inactive'
              }
            ]}
            onChange={handleSetStatus}
          />
        </div>
        <div className={b('lang')} />
      </div>
      <div className={b('carousel')}>
        <StoriesCarousel status={currentStatus} />
      </div>
    </div>
  );
};

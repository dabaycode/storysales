import React from 'react';
import block from 'bem-cn';
import './StoriesTab.scss';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ButtonsGroup } from '@components';
import { RootState, useAppDispatch } from '../../../../../../store';
import { StoriesCarousel } from '../../../../../../features/storiesGroupFeature/containers/StoriesCarousel/StoriesCarousel';
import { StoryStatus } from '../../../../../../features/editorFeature/editorSlice';
import {
  fetchStoriesGroup,
  storiesGroupSlice
} from '../../../../../../features/storiesGroupFeature/storiesGroupSlice';

const b = block('StoriesTab');

export const StoriesTab: React.FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const [currentStatus, setStatus] = React.useState<StoryStatus>(StoryStatus.DRAFT);
  const [isNoGroup, setNoGroup] = React.useState<boolean>(false);
  const handleSetStatus = (status: StoryStatus) => setStatus(status);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();

  const storiesGroupState = useSelector((state: RootState) => state.storiesGroup);

  React.useEffect(() => {
    if (groupId) {
      dispatch(fetchStoriesGroup({ appId, groupId }));
      setNoGroup(false);
    } else {
      dispatch(storiesGroupSlice.actions.init(null));
      setNoGroup(true);
    }
  }, [appId, groupId, dispatch]);

  if (storiesGroupState.status === 'pending') {
    return (
      <div className={b()}>
        <div className={b('header')}>
          <div className={b('title')}>Loading...</div>
        </div>
      </div>
    );
  }

  if (isNoGroup) {
    return (
      <div className={b()}>
        <div className={b('header')}>
          <div className={b('title')}>Create a group to create stories</div>
        </div>
      </div>
    );
  }

  if (!storiesGroupState.data) {
    return (
      <div className={b()}>
        <div className={b('header')}>
          <div className={b('title')}>No stories to display</div>
        </div>
      </div>
    );
  }

  const storiesGroup = storiesGroupState.data;

  return (
    <div className={b()}>
      <div className={b('header')}>
        <div className={b('title')}>
          <b>{storiesGroup.title}:</b> {storiesGroup.stories.length} Stories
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

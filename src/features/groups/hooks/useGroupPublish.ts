import { StoryStatus } from '@features/stories';
import { RootState, useAppDispatch } from '@store';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchChangeGroupActivity } from '../groupsSlice';
import { useGroup } from './useGroup';

export const useGroupPublish = (appId: string, groupId: string) => {
  const group = useGroup(groupId);

  const stories = useSelector((store: RootState) => store.stories.stories);
  const dispatch = useAppDispatch();

  useEffect(() => {
    let isGroupShouldBePublished = false;
    const storiesArray = Object.values(stories);

    storiesArray.forEach((storyItem) => {
      const storyDataArray = Object.values(storyItem.storyData);
      if (
        storyDataArray.some((storyDataItem: any) => storyDataItem.status === StoryStatus.ACTIVE)
      ) {
        isGroupShouldBePublished = true;
      }
    });

    if (group && isGroupShouldBePublished && !group?.active) {
      dispatch(fetchChangeGroupActivity({ groupId, appId, active: true }));
    } else if (group && !isGroupShouldBePublished && group?.active) {
      dispatch(fetchChangeGroupActivity({ groupId, appId, active: false }));
    }
  }, [stories]);
};

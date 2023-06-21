import { StoryStatus } from '@features/stories';
import { RootState, useAppDispatch } from '@store';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getStoriesFlattenedArr } from '@utils';
import { fetchChangeGroupPublishStatus } from '../groupsSlice';
import { GroupsType } from '../types';
import { useGroup } from './useGroup';

export const useGroupPublish = (
  appId?: string,
  groupId?: string,
  type: GroupsType = GroupsType.GROUP
) => {
  const group = useGroup(groupId ?? '', type);

  const stories = useSelector((store: RootState) => store.stories.stories);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!appId || !groupId) return;

    let isGroupShouldBePublished = false;
    const storiesArray = getStoriesFlattenedArr(stories);

    storiesArray.forEach((storyItem) => {
      const storyDataArray = Object.values(storyItem.storyData);
      if (
        storyDataArray.some((storyDataItem: any) => storyDataItem.status === StoryStatus.ACTIVE)
      ) {
        isGroupShouldBePublished = true;
      }
    });

    console.log(group);

    if (group && isGroupShouldBePublished && !group?.active) {
      dispatch(fetchChangeGroupPublishStatus({ groupId, appId, active: true }));
    } else if (group && !isGroupShouldBePublished && group?.active) {
      dispatch(fetchChangeGroupPublishStatus({ groupId, appId, active: false }));
    }
  }, [stories]);
};

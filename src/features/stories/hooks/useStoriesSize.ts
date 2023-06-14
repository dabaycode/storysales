import { GroupsType, fetchUpdateOnboarding } from '@features/groups';
import { fetchUpdateTemplate } from '@features/storyTemplates';
import { useAppDispatch } from '@store';
import { StorySize } from '@storysdk/react';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

export const useStoriesSize = (
  currentGroup?: any,
  appId?: string,
  templateId?: string
): [StorySize, Dispatch<SetStateAction<StorySize>>] => {
  const dispatch = useAppDispatch();

  const [storiesSize, setStoriesSize] = useState<StorySize>(
    currentGroup?.settings?.storiesSize ?? StorySize.LARGE
  );

  useEffect(() => {
    if (currentGroup?.settings?.storiesSize !== storiesSize) {
      setStoriesSize(currentGroup?.settings?.storiesSize ?? StorySize.LARGE);
    }
  }, [currentGroup]);

  useEffect(() => {
    if (
      appId &&
      currentGroup?.type === GroupsType.ONBOARDING &&
      currentGroup?.settings?.storiesSize !== storiesSize
    ) {
      dispatch(
        fetchUpdateOnboarding({
          appId,
          groupId: currentGroup.id,
          active: true,
          title: currentGroup.title,
          startTime: currentGroup.startDate,
          endTime: currentGroup.endDate,
          noNotification: true,
          settings: {
            ...currentGroup.settings,
            storiesSize
          }
        })
      );
    } else if (
      templateId &&
      currentGroup?.type === GroupsType.TEMPLATE &&
      currentGroup?.settings?.storiesSize !== storiesSize
    ) {
      dispatch(
        fetchUpdateTemplate({
          templateId,
          title: currentGroup.title,
          category: currentGroup.category,
          desctiption: currentGroup.description,
          noNotification: true,
          settings: {
            ...currentGroup.settings,
            storiesSize
          }
        })
      );
    }
  }, [storiesSize]);

  return [storiesSize, setStoriesSize];
};

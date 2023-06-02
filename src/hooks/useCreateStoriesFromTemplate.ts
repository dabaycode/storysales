import { Story, fetchCreateStory } from '@features';
import { nanoid } from 'nanoid';
import React, { useCallback } from 'react';
import { useAppDispatch } from '@store';
import { asyncForEach } from '@utils';

export const useCreateStoriesFromTemplate = (
  currentAppId: string,
  currentGroupId: string,
  onBeforeCreating?: () => void,
  onAfterCreating?: () => void
) => {
  const dispatch = useAppDispatch();

  const create = useCallback(
    async (stories: Story[]) => {
      if (!currentAppId || !currentGroupId) {
        return;
      }

      onBeforeCreating && onBeforeCreating();

      const newStories = stories.map((story) => ({
        ...story,
        id: nanoid()
      }));

      await asyncForEach(newStories, async (story: Story) => {
        dispatch(
          fetchCreateStory({
            appId: currentAppId,
            groupId: currentGroupId,
            story
          })
        );
      });

      onAfterCreating && onAfterCreating();
    },
    [currentAppId, currentGroupId, onBeforeCreating, onAfterCreating, dispatch]
  );

  return (stories: Story[]) => create(stories);
};

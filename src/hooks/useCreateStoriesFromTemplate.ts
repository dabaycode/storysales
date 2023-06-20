import { Story, StoryLayer, fetchCreateStory } from '@features';
import { nanoid } from 'nanoid';
import React, { useCallback } from 'react';
import { useAppDispatch } from '@store';
import { asyncForEach } from '@utils';

interface UseCreateStoriesFromTemplateProps {
  currentAppId: string;
  currentGroupId: string;
  onBeforeCreating?: () => void;
  onAfterCreating?: () => void;
}

export const useCreateStoriesFromTemplate = ({
  currentAppId,
  currentGroupId,
  onBeforeCreating,
  onAfterCreating
}: UseCreateStoriesFromTemplateProps) => {
  const dispatch = useAppDispatch();

  const create = useCallback(
    async (stories: StoryLayer[]) => {
      if (!currentAppId || !currentGroupId) {
        return;
      }

      onBeforeCreating && onBeforeCreating();

      const currentStories = stories.map((story) => Object.values(story.layers)).flat();

      const newStories = currentStories.map((story) => ({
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

  return (stories: StoryLayer[]) => create(stories);
};

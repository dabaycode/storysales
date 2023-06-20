import React, { useCallback } from 'react';
import { useAppDispatch } from '@store';
import { Story, StoryLayer, fetchCreateStory } from '@features';
import { nanoid } from 'nanoid';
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

      const newStories = [...stories];

      const newLayers = newStories.map((story) => {
        const newLayersGroupId = nanoid();

        const storyLayes = { ...story.layers };

        for (const key in storyLayes) {
          if (Object.prototype.hasOwnProperty.call(storyLayes, key)) {
            const layer = { ...storyLayes[key] };
            layer.id = nanoid();
            const layerData = { ...layer.layerData };
            layerData.layersGroupId = newLayersGroupId;
            layer.layerData = layerData;
            layer.widgets.forEach((widget) => {
              const newWidget = { ...widget };
              newWidget.id = `W${nanoid()}`;
              widget = newWidget;
            });
            storyLayes[key] = layer;
          }
        }

        return storyLayes;
      });

      const currentStories = newLayers.map((layer) => Object.values(layer)).flat();

      await asyncForEach(currentStories, async (story: Story) => {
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

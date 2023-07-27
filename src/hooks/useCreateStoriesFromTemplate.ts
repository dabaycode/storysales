import React, { useCallback } from 'react';
import { useAppDispatch } from '@store';
import {
  GroupsType,
  StoriesGroup,
  Story,
  StoryLayer,
  fetchCreateStory,
  fetchUpdateGroup,
  fetchUpdateOnboarding
} from '@features';
import { nanoid } from 'nanoid';
import { asyncForEach } from '@utils';

interface UseCreateStoriesFromTemplateProps {
  currentAppId: string;
  currentGroup?: StoriesGroup;
  templateSettings?: any;
  lastPosition?: number;
  onBeforeCreating?: () => void;
  onAfterCreating?: () => void;
}

export const useCreateStoriesFromTemplate = ({
  currentAppId,
  currentGroup,
  templateSettings,
  onBeforeCreating,
  onAfterCreating
}: UseCreateStoriesFromTemplateProps) => {
  const dispatch = useAppDispatch();

  const create = useCallback(
    async (stories: StoryLayer[]) => {
      if (!currentAppId || !currentGroup) {
        return;
      }

      onBeforeCreating && onBeforeCreating();

      let scoreResultLayersGroupId = templateSettings?.scoreResultLayersGroupId;

      const newStories = [...stories];
      const lastStoryPosition = currentGroup.settings?.lastStoryPosition || 0;

      const newLayers = newStories.map((story) => {
        const newLayersGroupId = nanoid();

        const storyLayes = { ...story.layers };

        for (const key in storyLayes) {
          if (Object.prototype.hasOwnProperty.call(storyLayes, key)) {
            const layer = { ...storyLayes[key] };

            layer.id = nanoid();
            const layerData = { ...layer.layerData };

            if (layerData.layersGroupId === scoreResultLayersGroupId) {
              scoreResultLayersGroupId = newLayersGroupId;
            }

            layer.position = lastStoryPosition + layer.position;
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
            groupId: currentGroup.id,
            story
          })
        );
      });

      if (
        scoreResultLayersGroupId &&
        currentStories.some((story) => story.layerData.layersGroupId === scoreResultLayersGroupId)
      ) {
        const params = {
          appId: currentAppId,
          groupId: currentGroup.id,
          active: currentGroup.active,
          title: currentGroup.title,
          startTime: currentGroup.startDate,
          endTime: currentGroup.endDate,
          noNotification: true,
          settings: {
            ...currentGroup.settings,
            scoreResultLayersGroupId
          }
        };

        if (currentGroup.type === GroupsType.GROUP) {
          dispatch(fetchUpdateGroup(params));
        } else if (currentGroup.type === GroupsType.ONBOARDING) {
          dispatch(fetchUpdateOnboarding(params));
        }
      }

      onAfterCreating && onAfterCreating();
    },
    [currentAppId, currentGroup, onBeforeCreating, templateSettings, onAfterCreating, dispatch]
  );

  return (stories: StoryLayer[]) => create(stories);
};

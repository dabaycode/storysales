import React, { useCallback } from 'react';
import { RootState, useAppDispatch } from '@store';
import {
  GroupsType,
  StoriesGroup,
  Story,
  StoryLayer,
  fetchCreateStory,
  fetchUpdateGroup,
  fetchUpdateOnboarding,
  fetchUpdateStory
} from '@features';
import { nanoid } from 'nanoid';
import { useParams } from 'react-router-dom';
import { useCurrentStoriesType } from '@features/stories/hooks';
import { useSelector } from 'react-redux';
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

  const { type } = useParams<{
    type: GroupsType;
  }>();

  const storiesType = useCurrentStoriesType(type);
  const currentStories = useSelector((store: RootState) => store[storiesType].stories);

  const selectedLayersGroupId =
    useSelector((store: RootState) => store[storiesType].editor.selectedLayersGroupId) ?? '';

  const getSelectedStory = useCallback(
    (storyId: string) => currentStories[selectedLayersGroupId].layers[storyId],
    [currentStories, selectedLayersGroupId]
  );

  const create = useCallback(
    async (stories: StoryLayer[], selectedStoryId) => {
      if (!currentAppId || !currentGroup) {
        return;
      }

      let selectedStory: Story | null = null;

      const lastStoryPosition = currentGroup.settings?.lastStoryPosition || 0;

      if (selectedStoryId) {
        selectedStory = getSelectedStory(selectedStoryId);
      }

      onBeforeCreating && onBeforeCreating();

      let scoreResultLayersGroupId = templateSettings?.scoreResultLayersGroupId;

      const newStories = [...stories];

      const newLayers = newStories.map((story) => {
        const newLayersGroupId = nanoid();

        const storyLayes = { ...story.layers };

        for (const key in storyLayes) {
          if (Object.prototype.hasOwnProperty.call(storyLayes, key)) {
            const layer = { ...storyLayes[key] };

            layer.id = nanoid();
            const layerData = { ...layer.layerData };

            if (layerData.layersGroupId === scoreResultLayersGroupId) {
              scoreResultLayersGroupId = selectedStory?.layerData.layersGroupId ?? newLayersGroupId;
            }

            layer.position = lastStoryPosition + layer.position;
            layerData.layersGroupId = selectedStory?.layerData.layersGroupId ?? newLayersGroupId;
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

      const newCurrentStories = newLayers.map((layer) => Object.values(layer)).flat();

      let index = 0;

      await asyncForEach(newCurrentStories, async (story: Story) => {
        if (selectedStory && index === 0) {
          dispatch(
            fetchUpdateStory({
              appId: currentAppId,
              groupId: currentGroup.id,
              story: {
                ...story,
                id: selectedStory.id,
                position: selectedStory.position,
                layerData: selectedStory.layerData
              }
            })
          );
        } else {
          dispatch(
            fetchCreateStory({
              appId: currentAppId,
              groupId: currentGroup.id,
              story
            })
          );
        }

        index += 1;
      });

      if (
        scoreResultLayersGroupId &&
        newCurrentStories.some(
          (story) => story.layerData.layersGroupId === scoreResultLayersGroupId
        )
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
    [
      currentAppId,
      currentGroup,
      onBeforeCreating,
      templateSettings,
      onAfterCreating,
      dispatch,
      selectedLayersGroupId,
      currentStories
    ]
  );

  return (stories: StoryLayer[], selectedStoryId?: string) => create(stories, selectedStoryId);
};

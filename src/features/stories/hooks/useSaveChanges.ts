import { useEffect } from 'react';
import { useAppDispatch } from '@store';
import { GroupsType } from '@features/groups';
import { useDebounce } from '@hooks';
import { ChangedObjectsType, SaveStatus, StoryLayers, WidgetElemetsSizes } from '../types';
import { WidgetsToImage } from '../consts';
import { fetchSaveStory, fetchSaveWidgetImage } from '../storiesSlice';
import { useCurrentStoriesSlice } from './useCurrentStoriesSlice';

export const useSaveChanges = (
  changedObjects: ChangedObjectsType[],
  stories: StoryLayers,
  appId?: string,
  groupId?: string,
  templateId?: string
) => {
  const changedObjectsDebounced = useDebounce(changedObjects, 500);

  const dispatch = useAppDispatch();
  const currentStoriesSlice = useCurrentStoriesSlice(
    templateId ? GroupsType.TEMPLATE : GroupsType.GROUP
  );

  useEffect(() => {
    const notSavedStoryObjects = changedObjectsDebounced
      .filter((item) => item.saveStatus === SaveStatus.NOT_SAVED)
      .reduce(
        (acc: { [layersGroupId: string]: { widgetId: string | null; storyId: string } }, item) => {
          acc[item.layersGroupId] = {
            widgetId: item.widgetId ?? null,
            storyId: item.storyId
          };

          return acc;
        },
        {}
      );

    if (Object.keys(notSavedStoryObjects).length === 0) {
      dispatch(currentStoriesSlice.actions.setSavingStatus('saved'));

      const savedStoryObjects = changedObjectsDebounced.filter(
        (item) => item.saveStatus === SaveStatus.SAVED
      );

      savedStoryObjects.forEach((item) => {
        dispatch(currentStoriesSlice.actions.deleteChangedObject(item.id));
      });

      return;
    }

    dispatch(currentStoriesSlice.actions.setSavingStatus('saving'));

    for (const layersGroupId in notSavedStoryObjects) {
      if (Object.prototype.hasOwnProperty.call(notSavedStoryObjects, layersGroupId)) {
        const story =
          stories?.[layersGroupId]?.layers?.[notSavedStoryObjects[layersGroupId].storyId];

        if (notSavedStoryObjects[layersGroupId].widgetId) {
          const widget = stories?.[layersGroupId]?.layers[
            notSavedStoryObjects[layersGroupId].storyId
          ].widgets.find((w) => w.id === notSavedStoryObjects[layersGroupId].widgetId);

          if (widget) {
            let sizes: WidgetElemetsSizes | undefined;
            if (WidgetsToImage.includes(widget.content.type)) {
              const widgetElement = document.querySelector(`#${widget.id}`);

              if (widgetElement) {
                const title = widgetElement.querySelector('.StorySdk-widgetTitle') as HTMLElement;
                const answers = widgetElement.querySelectorAll(
                  '.StorySdk-widgetAnswerTitle'
                ) as NodeListOf<HTMLElement>;

                sizes = {
                  widget: {
                    width: widgetElement.clientWidth,
                    height: widgetElement.clientHeight
                  },
                  title: {
                    width: title ? title.clientWidth : 0,
                    height: title ? title.clientHeight : 0,
                    fontSize: title ? parseInt(title.style.fontSize, 10) : 0
                  }
                };

                answers.forEach((answer) => {
                  const answerId = answer.dataset.id;

                  if (!answerId || !sizes) return;

                  sizes.answers = sizes.answers || {};

                  sizes.answers[answerId] = {
                    width: answer.clientWidth,
                    height: answer.clientHeight,
                    fontSize: parseInt(answer.style.fontSize, 10)
                  };
                });
              }
            }

            dispatch(
              fetchSaveWidgetImage({
                appId,
                groupId,
                templateId,
                story,
                widget,
                sizes
              })
            );
          }
        } else {
          dispatch(
            fetchSaveStory({
              appId,
              groupId,
              templateId,
              story
            })
          );
        }
      }
    }
  }, [changedObjectsDebounced]);
};

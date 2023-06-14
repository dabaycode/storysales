import {
  fetchUpdateGroup,
  fetchUpdateOnboarding,
  GroupsType,
  StoriesGroup
} from '@features/groups';
import { RootState, useAppDispatch } from '@store';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { InteractiveWidgets } from '../consts';

interface LogicModeOffParams {
  appId?: string;
  currentGroup?: StoriesGroup;
  selectedLayersGroupId: string | null;
  selectedStoryId: string | null;
}

export const useLogicModeOff = ({
  appId,
  currentGroup,
  selectedLayersGroupId,
  selectedStoryId
}: LogicModeOffParams) => {
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedWidgetIds = useSelector(
    (store: RootState) => store.stories.editor.selectedWidgetIds
  );
  const widgets = Object.values(stories)
    .map((story) => Object.values(story.layers))
    .flat()
    .map((layer) => layer.widgets)
    .flat();

  const widgetsLength = widgets.length;

  useEffect(() => {
    if (selectedLayersGroupId && selectedStoryId && currentGroup) {
      const leftWidgetsTypes = widgets
        .filter(({ id }) => !selectedWidgetIds.includes(id))
        .map(({ content }) => content.type);

      if (!InteractiveWidgets.some((widgetType) => leftWidgetsTypes.includes(widgetType))) {
        const params = {
          appId,
          groupId: currentGroup.id,
          active: currentGroup.active,
          title: currentGroup.title,
          startTime: currentGroup.startDate,
          endTime: currentGroup.endDate,
          noNotification: true,
          settings: {
            ...currentGroup.settings,
            scoreResultLayersGroupId: null
          }
        };
        if (currentGroup.type === GroupsType.ONBOARDING) {
          dispatch(fetchUpdateOnboarding(params));
        }
        if (currentGroup.type === GroupsType.GROUP) {
          dispatch(fetchUpdateGroup(params));
        }
      }
    }
  }, [widgetsLength, selectedStoryId]);
};

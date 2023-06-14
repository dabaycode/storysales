import React from 'react';
import { SettingsBox } from '@modules';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  ControlGroup,
  SettingAlignOnChangeType,
  SettingsAlign,
  SettingsInput
} from '@features/stories/editorSettings/components';
import {
  GroupsType,
  getAlignHorizontalWidgets,
  getAlignVerticalWidgets,
  storiesSlice
} from '@features';
import { useParams } from 'react-router-dom';
import { useCurrentStoriesSlice, useCurrentStoriesType } from '@features/stories/hooks';

export const StoryGroupTools: React.FC = () => {
  const dispatch = useAppDispatch();

  const { type } = useParams<{
    type: GroupsType;
  }>();
  const currentStoriesSlice = useCurrentStoriesSlice(type);
  const currentStoriesType = useCurrentStoriesType(type);

  const selectedLayersGroupId =
    useSelector((store: RootState) => store[currentStoriesType].editor.selectedLayersGroupId) ?? '';
  const selectedStory = useSelector(
    (store: RootState) =>
      store[currentStoriesType].stories[selectedLayersGroupId].layers[
      store[currentStoriesType].stories[selectedLayersGroupId].activeLayerId
      ]
  );

  const selectedWidgetIds = useSelector(
    (store: RootState) => store[currentStoriesType].editor.selectedWidgetIds
  );
  const groupPosition = useSelector((store: RootState) => store[currentStoriesType].editor.group);

  const { t } = useTranslation();

  const handleAlignChange = (params: SettingAlignOnChangeType) => {
    const widgets = selectedStory.widgets.filter((item) => selectedWidgetIds.includes(item.id));

    if (params.horizontal && groupPosition) {
      const newWidgets = getAlignHorizontalWidgets(params.horizontal, widgets, groupPosition);

      newWidgets.forEach((widget) => {
        dispatch(currentStoriesSlice.actions.updateStoryWidget({ widgetId: widget.id, widget }));
      });

      dispatch(storiesSlice.actions.setSelectedGroupAlign(params.horizontal));
    } else if (params.vertical && groupPosition) {
      const newWidgets = getAlignVerticalWidgets(params.vertical, widgets, groupPosition);

      newWidgets.forEach((widget) => {
        dispatch(currentStoriesSlice.actions.updateStoryWidget({ widgetId: widget.id, widget }));
      });

      dispatch(currentStoriesSlice.actions.setSelectedGroupAlign(params.vertical));
    }
  };

  return (
    <SettingsBox>
      <SettingsBox.Title>{t('editor.groupSettings')}</SettingsBox.Title>
      <SettingsBox.Group>
        <SettingsBox.Field>
          <SettingsAlign onChange={handleAlignChange} />
        </SettingsBox.Field>
      </SettingsBox.Group>
      {groupPosition && (
        <SettingsBox.Group title={t('editor.position')}>
          <SettingsBox.Field>
            <ControlGroup isLocked>
              <SettingsInput
                disabled
                postfix="px"
                prefix="X"
                type="number"
                value={groupPosition.x}
              />
              <SettingsInput
                disabled
                postfix="px"
                prefix="Y"
                type="number"
                value={groupPosition.y}
              />
            </ControlGroup>
          </SettingsBox.Field>
          <SettingsBox.Field>
            <ControlGroup isLocked>
              <SettingsInput
                disabled
                postfix="px"
                prefix="W"
                type="number"
                value={groupPosition.width}
              />
              <SettingsInput
                disabled
                postfix="px"
                prefix="H"
                type="number"
                value={groupPosition.height}
              />
            </ControlGroup>
          </SettingsBox.Field>
        </SettingsBox.Group>
      )}
    </SettingsBox>
  );
};

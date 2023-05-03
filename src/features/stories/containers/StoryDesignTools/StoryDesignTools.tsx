import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  GroupsType,
  SettingsOpenLayerSelect,
  STORY_HEIGHT,
  STORY_HEIGHT_LARGE,
  STORY_WIDTH
} from '@features';
import { RootState, useAppDispatch } from '@store';
import { ColorPicker, SettingsBox } from '@modules';
import {
  fetchCreateStory,
  storiesSlice,
  fetchUpdateStoryBackground,
  fetchRemoveLayersGroup,
  fetchUpdateLayersGroupStatus,
  fetchRemoveStory,
  fetchChangeStoriesLayerVisibility
} from '@features/stories/storiesSlice';
import { nanoid } from 'nanoid';
import { BackgroundBlob, StoryStatus, StorySize } from '@features/stories/types';
import { informSlice } from '@features/inform';
import { onUploadProgress } from '@features/inform/utils';
import { useTranslation } from 'react-i18next';
import { useIsDefaultLanguageChoosen } from '@features/stories/hooks';
import { useGroupPublish } from '@features/groups/hooks';
import { COLOR_DEFAULT } from '@modules/EditorModule/widgets/_components/ColorPicker/constants/colorPickerStyles';
import block from 'bem-cn';
import { BackgroundType } from '@storysdk/react';
import { Icon, SwitchGroup } from '@components';
import { getActiveStoriesFlatterArr, getInitStoryParams } from '@utils';
import { SettingsButton } from '../../editorSettings/components/SettingsButton/SettingsButton';
import { SettingsSelect } from '../../editorSettings/components/SettingsSelect/SettingsSelect';
import { ControlGroup } from '../../editorSettings/components/ControlGroup/ControlGroup';
import { SettingsInput } from '../../editorSettings/components/SettingsInput/SettingsInput';
import './StoryDesignTools.scss';

const b = block('StoryDesignTools');

export const StoryDesignTools: React.FC = () => {
  const { appId, groupId, type } = useParams<{
    appId: string;
    groupId: string;
    type: GroupsType;
  }>();
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedLayersGroupId =
    useSelector((store: RootState) => store.stories.editor.selectedLayersGroupId) ?? '';
  const selectedLayerGroup = useSelector(
    (store: RootState) => store.stories.stories[selectedLayersGroupId]
  );
  const creatingStoryStatus = useSelector((store: RootState) => store.stories.creatingStatus);
  const selectedStoryId = selectedLayerGroup.activeLayerId;
  const selectedStory = selectedLayerGroup ? selectedLayerGroup.layers[selectedStoryId] : undefined;

  const onDefaultLocale = useIsDefaultLanguageChoosen();
  const app = useSelector((store: RootState) => store.appManager);
  const isActive = app.currentLocale && !selectedStory?.storyData[app.currentLocale].is_hidden;
  const isPublished =
    app.currentLocale && selectedStory?.storyData[app.currentLocale].status === StoryStatus.ACTIVE;

  const positionsValues = getActiveStoriesFlatterArr(stories).map((_, index) => ({
    value: index + 1,
    title: `#${index + 1}`
  }));

  const groups = useSelector((store: RootState) => store.groups.groups);
  const onboardings = useSelector((store: RootState) => store.onboardings.onboardings);

  const groupList = type === GroupsType.GROUP ? groups : onboardings;
  const currentGroup = groupList.find((group) => group.id === groupId);

  let lastLayersGroupPosition = 0;

  Object.values(stories).forEach((story) => {
    if (story.position > lastLayersGroupPosition) {
      lastLayersGroupPosition = story.position;
    }
  });

  const { t } = useTranslation();

  useGroupPublish(appId, groupId);

  const handleChangeBackground = (background: BackgroundBlob | BackgroundType): void => {
    if (background.type === 'video' || background.type === 'image') {
      const newModalId = nanoid(6);

      dispatch(
        informSlice.actions.addMessage({
          id: newModalId,
          type: 'progress',
          // @ts-ignore
          text: background.value.name
        })
      );

      dispatch(
        fetchUpdateStoryBackground({
          storyId: selectedStoryId,
          layersGroupId: selectedLayersGroupId,
          background: background as BackgroundBlob,
          onUploadProgress: onUploadProgress(dispatch),
          modalProgressId: newModalId
        })
      );
    } else {
      dispatch(
        storiesSlice.actions.setBackground({
          id: selectedStoryId,
          layersGroupId: selectedLayersGroupId,
          background: {
            ...background,
            isFilled: selectedStory?.background.isFilled ?? false
          } as BackgroundType
        })
      );
    }
  };

  const handleChangeBackgroundFilled = (isFilled: boolean) => {
    dispatch(
      storiesSlice.actions.setBackgroundFilled({
        id: selectedStoryId,
        layersGroupId: selectedLayersGroupId,
        isFilled
      })
    );
  };

  const handleRemoveLayersGroup = () => {
    dispatch(
      fetchRemoveLayersGroup({
        appId,
        groupId,
        layersGroupId: selectedLayersGroupId
      })
    );
  };

  const handleChangePosition = (position: number) => {
    dispatch(storiesSlice.actions.setPosition(position));
  };

  const handleCopyLayersGroup = () => {
    const layerData = {
      layersGroupId: nanoid(),
      score: {
        letter: 'A',
        points: 0
      }
    };

    for (const layerId in stories[selectedLayersGroupId].layers) {
      if (stories[selectedLayersGroupId].layers[layerId]) {
        dispatch(
          fetchCreateStory({
            appId,
            groupId,
            story: {
              ...stories[selectedLayersGroupId].layers[layerId],
              widgets: stories[selectedLayersGroupId].layers[layerId].widgets.map((widget) => ({
                ...widget,
                id: nanoid()
              })),
              layerData: {
                ...layerData,
                isDefaultLayer:
                  stories[selectedLayersGroupId].layers[layerId].layerData.isDefaultLayer,
                positionInGroup:
                  stories[selectedLayersGroupId].layers[layerId].layerData.positionInGroup
              },
              position: lastLayersGroupPosition + 1
            }
          })
        );
      }
    }
  };

  const handleChangeVisibility = (isHidden: boolean) => {
    dispatch(
      fetchChangeStoriesLayerVisibility({
        appId,
        groupId,
        layersGroupId: selectedLayersGroupId,
        isHidden
      })
    );
  };

  const handleChangeSatus = (status: StoryStatus) => {
    dispatch(
      fetchUpdateLayersGroupStatus({
        appId,
        groupId,
        layersGroupId: selectedLayersGroupId,
        status
      })
    );

    if (status === StoryStatus.ACTIVE) {
      dispatch(storiesSlice.actions.setScheduleLayersGroupId(selectedLayersGroupId));
    }
  };

  let lastLayerInGroupPosition = 0;

  const layers = Object.values(selectedLayerGroup.layers)
    .sort((layerA, layerB) => layerA.layerData.positionInGroup - layerB.layerData.positionInGroup)
    .map((layer) => {
      if (layer.layerData.positionInGroup > lastLayerInGroupPosition) {
        lastLayerInGroupPosition = layer.layerData.positionInGroup;
      }

      return {
        value: layer.id,
        title: `${t('editor.layer')} #${layer.layerData.positionInGroup} ${layer.layerData.isDefaultLayer ? `(${t('editor.default')})` : ''
          }`
      };
    });

  const handleAddLayer = () => {
    if (creatingStoryStatus !== 'creating') {
      dispatch(
        fetchCreateStory({
          appId,
          groupId,
          story: getInitStoryParams(stories[selectedLayersGroupId].position, {
            ...stories[selectedLayersGroupId].layers[selectedStoryId].layerData,
            positionInGroup: lastLayerInGroupPosition + 1,
            isActiveLayerInEditor: true,
            isDefaultLayer: false
          })
        })
      );
    }
  };

  const handleChangeLayer = (id: string) => {
    dispatch(storiesSlice.actions.setActiveLayerId(id));
  };

  const handleChangeDefaultLayerId = (id: string) => {
    dispatch(storiesSlice.actions.setDefaultLayerId(id));
  };

  const handleRemoveLayer = (id: string) => {
    const newDefaultId = layers.find((layer) => layer.value !== id)?.value;
    if (selectedLayerGroup.defaultLayerId === id && newDefaultId) {
      dispatch(storiesSlice.actions.setDefaultLayerId(newDefaultId));
    }

    dispatch(
      fetchRemoveStory({
        appId,
        groupId,
        storyId: id,
        layersGroupId: selectedLayersGroupId
      })
    );
  };

  const handleScheduleClick = () => {
    dispatch(storiesSlice.actions.setScheduleLayersGroupId(selectedLayersGroupId));
  };

  return (
    <SettingsBox withToggle>
      <SettingsBox.Title>{t('editor.storySettings')}</SettingsBox.Title>
      <SettingsBox.Group title={t('editor.storySize')}>
        <ControlGroup isLocked>
          <SettingsInput disabled postfix="px" prefix="W" type="number" value={STORY_WIDTH} />
          <SettingsInput
            disabled
            postfix="px"
            prefix="H"
            type="number"
            value={
              currentGroup?.settings?.storiesSize === StorySize.LARGE
                ? STORY_HEIGHT_LARGE
                : STORY_HEIGHT
            }
          />
        </ControlGroup>
      </SettingsBox.Group>
      <SettingsBox.Group title={t('editor.layers')} onAction={handleAddLayer}>
        <SettingsOpenLayerSelect
          defaultId={selectedLayerGroup.defaultLayerId}
          options={layers}
          value={selectedLayerGroup.activeLayerId}
          onChange={handleChangeLayer}
          onChangeDefaultId={handleChangeDefaultLayerId}
          onRemoveLayer={handleRemoveLayer}
        />
      </SettingsBox.Group>
      <SettingsBox.Group title={t('editor.storyPosition')}>
        <SettingsSelect
          options={positionsValues}
          value={selectedStory?.position}
          onChange={handleChangePosition}
        />
      </SettingsBox.Group>
      <SettingsBox.Group title={t('editor.background')}>
        <ColorPicker
          className={b('colorPicker')}
          value={selectedStory?.background ?? COLOR_DEFAULT}
          withVideo
          onChange={handleChangeBackground}
        />
        <SwitchGroup
          isChecked={!!selectedStory?.background.isFilled}
          isDisabled={currentGroup?.type === GroupsType.ONBOARDING}
          label={t('editor.fillBackground')}
          onToggle={() => handleChangeBackgroundFilled(!selectedStory?.background.isFilled)}
        />
      </SettingsBox.Group>
      <SettingsBox.Group>
        <SettingsBox.Field>
          <SettingsButton
            icon={<Icon name={isPublished ? 'archive' : 'publish'} />}
            onClick={() => handleChangeSatus(isPublished ? StoryStatus.DRAFT : StoryStatus.ACTIVE)}
          >
            {isPublished ? t('dashboard.stories.removeToDraft') : t('dashboard.stories.publish')}
          </SettingsButton>
        </SettingsBox.Field>

        <SettingsBox.Field>
          <SettingsButton icon={<Icon name="calendar-fresh" />} onClick={handleScheduleClick}>
            {t('dashboard.stories.schedule')}
          </SettingsButton>
        </SettingsBox.Field>

        {onDefaultLocale && (
          <SettingsBox.Field>
            <SettingsButton icon={<Icon name="copy" />} onClick={handleCopyLayersGroup}>
              {t('editor.duplicate')}
            </SettingsButton>
          </SettingsBox.Field>
        )}

        <SettingsBox.Field>
          {onDefaultLocale ? (
            <SettingsButton icon={<Icon name="delete" />} onClick={handleRemoveLayersGroup}>
              {t('editor.delete')}
            </SettingsButton>
          ) : (
            <SettingsButton
              icon={<Icon name={isActive ? 'hide' : 'show'} />}
              onClick={() => handleChangeVisibility(!!isActive)}
            >
              {isActive ? t('editor.hide') : t('editor.show')}
            </SettingsButton>
          )}
        </SettingsBox.Field>
      </SettingsBox.Group>
    </SettingsBox>
  );
};

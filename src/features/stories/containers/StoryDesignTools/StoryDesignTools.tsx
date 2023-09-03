import React, { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  fetchChangeTemplateStoriesLayerVisibility,
  fetchCreateTemplateStory,
  fetchRemoveTemplateLayersGroup,
  fetchRemoveTemplateStory,
  fetchUpdateGroup,
  fetchUpdateOnboarding,
  fetchUpdateTemplate,
  fetchUpdateTemplateLayersGroupStatus,
  GroupsType,
  SettingsOpenLayerSelect,
  SIZE_PRESETS,
  SizePresetKeys,
  STORY_HEIGHT,
  STORY_HEIGHT_LARGE,
  STORY_WIDTH,
  Templates
} from '@features';
import { RootState, useAppDispatch } from '@store';
import {
  ColorPicker,
  SettingsBox,
  StoryEditorAction,
  useStoryEditor,
  useStoryEditorDispatch
} from '@modules';
import {
  fetchCreateStory,
  fetchUpdateStoryBackground,
  fetchRemoveLayersGroup,
  fetchUpdateLayersGroupStatus,
  fetchRemoveStory,
  fetchChangeStoriesLayerVisibility,
  storiesSlice
} from '@features/stories/storiesSlice';
import { nanoid } from 'nanoid';
import { BackgroundBlob, StoryStatus, StorySize } from '@features/stories/types';
import { informSlice } from '@features/inform';
import { onUploadProgress } from '@features/inform/utils';
import { useTranslation } from 'react-i18next';
import {
  useCurrentStoriesSlice,
  useCurrentStoriesType,
  useGetCurrentGroup,
  useIsDefaultLanguageChoosen
} from '@features/stories/hooks';
import { useGroupPublish } from '@features/groups/hooks';
import { COLOR_DEFAULT } from '@modules/EditorModule/widgets/_components/ColorPicker/constants/colorPickerStyles';
import block from 'bem-cn';
import { BackgroundColorType, BackgroundType, MediaType } from '@storysdk/react';
import { Icon, SwitchGroup } from '@components';
import { getActiveStoriesFlattenedArr, getInitStoryParams } from '@utils';
import { SettingsButton } from '../../editorSettings/components/SettingsButton/SettingsButton';
import { SettingsSelect } from '../../editorSettings/components/SettingsSelect/SettingsSelect';
import { ControlGroup } from '../../editorSettings/components/ControlGroup/ControlGroup';
import { SettingsInput } from '../../editorSettings/components/SettingsInput/SettingsInput';
import './StoryDesignTools.scss';

const b = block('StoryDesignTools');

export const StoryDesignTools: React.FC = () => {
  const { appId, groupId, templateId, type, category } = useParams<{
    appId?: string;
    groupId?: string;
    templateId?: string;
    type: GroupsType;
    category?: Templates.Category;
  }>();
  const dispatch = useAppDispatch();

  const currentStoriesType = useCurrentStoriesType(type);
  const currentStoriesSlice = useCurrentStoriesSlice(type);

  const storyEditorState = useStoryEditor();
  const storyEditorDispatch = useStoryEditorDispatch();

  const stories = useSelector((store: RootState) => store[currentStoriesType].stories);
  const selectedLayersGroupId =
    useSelector((store: RootState) => store[currentStoriesType].editor.selectedLayersGroupId) ?? '';
  const selectedLayerGroup = useSelector(
    (store: RootState) => store[currentStoriesType].stories[selectedLayersGroupId]
  );
  const creatingStoryStatus = useSelector(
    (store: RootState) => store[currentStoriesType].creatingStatus
  );
  const selectedStoryId = selectedLayerGroup.activeLayerId;
  const selectedStory = storyEditorState?.story;

  const onDefaultLocale = useIsDefaultLanguageChoosen();
  const app = useSelector((store: RootState) => store.appManager);
  const isActive = app.currentLocale && !selectedStory?.storyData[app.currentLocale].is_hidden;
  const isPublished =
    app.currentLocale && selectedStory?.storyData[app.currentLocale].status === StoryStatus.ACTIVE;

  const currentGroup = useGetCurrentGroup(type, templateId ?? groupId, !!templateId);

  const [selectedSizePreset, setSelectedSizePreset] = React.useState<SizePresetKeys>(
    currentGroup.settings?.sizePreset ?? SizePresetKeys.AndroidLarge
  );

  const positionsValues = getActiveStoriesFlattenedArr(stories).map((_, index) => ({
    value: index + 1,
    title: `#${index + 1}`
  }));

  const sizePresetsValues = useMemo(() => {
    const result = [];

    for (const key in SIZE_PRESETS) {
      if (Object.prototype.hasOwnProperty.call(SIZE_PRESETS, key)) {
        result.push({
          value: key,
          title: SIZE_PRESETS[key].title
        });
      }
    }
    return result;
  }, []);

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
      storyEditorDispatch &&
        storyEditorDispatch({
          type: StoryEditorAction.UPDATE_STORY,
          payload: {
            background: {
              ...background,
              isFilled: selectedStory?.background.isFilled ?? false
            }
          }
        });
    }
  };

  const handleChangeBackgroundFilled = (isFilled: boolean) => {
    storyEditorDispatch &&
      storyEditorState?.story &&
      storyEditorDispatch({
        type: StoryEditorAction.UPDATE_STORY,
        payload: {
          background: {
            ...storyEditorState.story.background,
            isFilled
          }
        }
      });
  };

  const handleRemoveLayersGroup = () => {
    if (type === GroupsType.TEMPLATE && templateId) {
      dispatch(
        fetchRemoveTemplateLayersGroup({
          templateId,
          layersGroupId: selectedLayersGroupId
        })
      );
    } else if (appId && groupId) {
      dispatch(
        fetchRemoveLayersGroup({
          appId,
          groupId,
          layersGroupId: selectedLayersGroupId
        })
      );
    }
  };

  const handleChangePosition = (position: number) => {
    dispatch(currentStoriesSlice.actions.setPosition(position));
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
        if (type === GroupsType.TEMPLATE && templateId) {
          dispatch(
            fetchCreateTemplateStory({
              templateId,
              story: {
                ...stories[selectedLayersGroupId].layers[layerId],
                widgets: stories[selectedLayersGroupId].layers[layerId].widgets.map((widget) => ({
                  ...widget,
                  id: `W${nanoid()}`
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
        } else if (appId && groupId) {
          dispatch(
            fetchCreateStory({
              appId,
              groupId,
              story: {
                ...stories[selectedLayersGroupId].layers[layerId],
                widgets: stories[selectedLayersGroupId].layers[layerId].widgets.map((widget) => ({
                  ...widget,
                  id: `W${nanoid()}`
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
    }
  };

  const handleChangeVisibility = (isHidden: boolean) => {
    if (type === GroupsType.TEMPLATE && templateId) {
      dispatch(
        fetchChangeTemplateStoriesLayerVisibility({
          templateId,
          layersGroupId: selectedLayersGroupId,
          isHidden
        })
      );
    } else if (appId && groupId) {
      dispatch(
        fetchChangeStoriesLayerVisibility({
          appId,
          groupId,
          layersGroupId: selectedLayersGroupId,
          isHidden
        })
      );
    }
  };

  const handleChangeSatus = (status: StoryStatus) => {
    if (type === GroupsType.TEMPLATE && templateId) {
      dispatch(
        fetchUpdateTemplateLayersGroupStatus({
          templateId,
          layersGroupId: selectedLayersGroupId,
          status
        })
      );
    } else if (appId && groupId) {
      dispatch(
        fetchUpdateLayersGroupStatus({
          appId,
          groupId,
          layersGroupId: selectedLayersGroupId,
          status
        })
      );

      if (status === StoryStatus.ACTIVE) {
        dispatch(storiesSlice.actions.setShareStoryId(selectedStoryId));
      }
    }

    if (status === StoryStatus.ACTIVE) {
      dispatch(currentStoriesSlice.actions.setLastPublishedStoryId(selectedStoryId));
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
      if (type === GroupsType.TEMPLATE && templateId) {
        dispatch(
          fetchCreateTemplateStory({
            templateId,
            story: getInitStoryParams(stories[selectedLayersGroupId].position, {
              ...stories[selectedLayersGroupId].layers[selectedStoryId].layerData,
              positionInGroup: lastLayerInGroupPosition + 1,
              isActiveLayerInEditor: true,
              isDefaultLayer: false
            })
          })
        );
      } else if (appId && groupId) {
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
    }
  };

  const handleChangeLayer = (id: string) => {
    dispatch(currentStoriesSlice.actions.setActiveLayerId(id));
  };

  const handleChangeDefaultLayerId = (id: string) => {
    dispatch(currentStoriesSlice.actions.setDefaultLayerId(id));
  };

  const handleRemoveLayer = (id: string) => {
    const newDefaultId = layers.find((layer) => layer.value !== id)?.value;
    if (selectedLayerGroup.defaultLayerId === id && newDefaultId) {
      dispatch(currentStoriesSlice.actions.setDefaultLayerId(newDefaultId));
    }

    if (type === GroupsType.TEMPLATE && templateId) {
      dispatch(
        fetchRemoveTemplateStory({
          templateId,
          storyId: id,
          layersGroupId: selectedLayersGroupId
        })
      );
    } else if (appId && groupId) {
      dispatch(
        fetchRemoveStory({
          appId,
          groupId,
          storyId: id,
          layersGroupId: selectedLayersGroupId
        })
      );
    }
  };

  const handleScheduleClick = () => {
    dispatch(currentStoriesSlice.actions.setScheduleLayersGroupId(selectedLayersGroupId));
  };

  useEffect(() => {
    if (currentGroup && currentGroup.settings?.sizePreset !== selectedSizePreset) {
      if (type === GroupsType.TEMPLATE) {
        const templateParams = {
          templateId,
          active: currentGroup.active,
          title: currentGroup.title,
          description: currentGroup.description,
          type: currentGroup.type,
          category: currentGroup.category,
          noNotification: true,
          settings: {
            ...currentGroup.settings,
            sizePreset: selectedSizePreset
          }
        };

        dispatch(fetchUpdateTemplate(templateParams));
        return;
      }

      const params = {
        appId,
        groupId,
        active: currentGroup.active,
        title: currentGroup.title,
        description: currentGroup.description,
        startTime: currentGroup.startDate,
        endTime: currentGroup.endDate,
        noNotification: true,
        settings: {
          ...currentGroup.settings,
          sizePreset: selectedSizePreset
        }
      };

      if (type === GroupsType.ONBOARDING) {
        dispatch(fetchUpdateOnboarding(params));
      } else if (type === GroupsType.GROUP) {
        dispatch(fetchUpdateGroup(params));
      }
    }
  }, [type, selectedSizePreset, currentGroup, appId, groupId, templateId, dispatch]);

  return (
    <SettingsBox withToggle>
      <SettingsBox.Title>{t('editor.storySettings')}</SettingsBox.Title>
      <SettingsBox.Group isGap title={t('editor.storySize')}>
        <ControlGroup isLocked>
          <SettingsInput
            disabled
            postfix="px"
            prefix="W"
            type="number"
            value={selectedSizePreset ? SIZE_PRESETS[selectedSizePreset].width : 0}
          />
          <SettingsInput
            disabled
            postfix="px"
            prefix="H"
            type="number"
            value={selectedSizePreset ? SIZE_PRESETS[selectedSizePreset].height : 0}
          />
        </ControlGroup>
        {(currentGroup?.type === GroupsType.ONBOARDING ||
          (type === GroupsType.TEMPLATE && category === Templates.Category.ONBOARDING)) && (
            <ControlGroup paddingRight={17}>
              <SettingsSelect
                options={sizePresetsValues}
                value={selectedSizePreset}
                onChange={(value) => {
                  setSelectedSizePreset(value);
                }}
              />
            </ControlGroup>
          )}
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
          availableTypes={[
            BackgroundColorType.COLOR,
            BackgroundColorType.GRADIENT,
            MediaType.IMAGE,
            MediaType.VIDEO
          ]}
          className={b('colorPicker')}
          value={selectedStory?.background ?? COLOR_DEFAULT}
          onChange={handleChangeBackground}
        />
        <SwitchGroup
          isChecked={!!selectedStory?.background.isFilled}
          isDisabled={
            currentGroup?.type === GroupsType.ONBOARDING ||
            (type === GroupsType.TEMPLATE && category === Templates.Category.ONBOARDING)
          }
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

        {type !== GroupsType.TEMPLATE && (
          <SettingsBox.Field>
            <SettingsButton icon={<Icon name="calendar-fresh" />} onClick={handleScheduleClick}>
              {t('dashboard.stories.schedule')}
            </SettingsButton>
          </SettingsBox.Field>
        )}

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

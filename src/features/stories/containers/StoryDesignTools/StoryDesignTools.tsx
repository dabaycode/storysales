import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  GroupsType,
  SettingsOpenSelect,
  STORY_HEIGHT,
  STORY_HEIGHT_LARGE,
  STORY_WIDTH
} from '@features';
import { RootState, useAppDispatch } from '@store';
import { ColorPicker, SettingsBox } from '@modules';
import {
  fetchCreateStory,
  fetchRemoveStory,
  storiesSlice,
  fetchSaveStories,
  fetchUpdateStoryBackground,
  fetchChangeStoryVisibility,
  fetchUpdateStoryStatus
} from '@features/stories/storiesSlice';
import { nanoid } from 'nanoid';
import { Story, BackgroundBlob, StoryStatus, StorySize } from '@features/stories/types';
import { informSlice } from '@features/inform';
import { onUploadProgress } from '@features/inform/utils';
import { useTranslation } from 'react-i18next';
import { useIsDefaultLanguageChoosen } from '@features/stories/hooks';
import { useGroupPublish } from '@features/groups/hooks';
import { COLOR_DEFAULT } from '@modules/EditorModule/widgets/_components/ColorPicker/constants/colorPickerStyles';
import block from 'bem-cn';
import { BackgroundType } from '@storysdk/react';
import { Icon, SwitchGroup } from '@components';
import { getActiveStoriesFlatterArr, getInitStoryParams, getStoriesFlatterArr } from '@utils';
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
      fetchRemoveStory({
        appId,
        groupId,
        storyId: selectedStoryId,
        layersGroupId: selectedLayersGroupId
      })
    ).then(() => {
      let i = 0;

      const newStories = Object.values(stories[selectedLayersGroupId].layers)
        .filter((item) => item.id !== selectedStoryId)
        .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
        .map((item) => {
          i += 1;

          return {
            ...item,
            position: i
          };
        });

      dispatch(
        storiesSlice.actions.updateStories({
          layers: newStories,
          layersGroupId: selectedLayersGroupId
        })
      );
      if (newStories[newStories.length - 1]) {
        dispatch(
          storiesSlice.actions.setSelectedLayersGroupId(
            newStories[newStories.length - 1].layerData.layersGroupId
          )
        );
      } else {
        dispatch(storiesSlice.actions.setSelectedLayersGroupId(null));
      }
      dispatch(fetchSaveStories({ appId, groupId, stories: newStories, noNotification: true }));
    });
  };

  const handleChangePosition = (position: number) => {
    dispatch(storiesSlice.actions.setPosition(position));
  };

  // TODO: Дописать проверку на дубликат позиции
  const handleCopyStory = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: {
          ...stories[selectedLayersGroupId].layers[selectedStoryId],
          layerData: {
            layersGroupId: nanoid(),
            score: {
              letter: 'A',
              points: 0
            }
          },
          position: positionsValues[positionsValues.length - 1].value + 1
        }
      })
    );
  };

  const handleChangeVisibility = (isHidden: boolean) => {
    dispatch(
      fetchChangeStoryVisibility({
        appId,
        groupId,
        layersGroupId: selectedLayersGroupId,
        storyId: selectedStoryId,
        isHidden
      })
    );
  };

  const handleChangeSatus = (status: StoryStatus) => {
    dispatch(
      fetchUpdateStoryStatus({
        appId,
        groupId,
        layersGroupId: selectedLayersGroupId,
        storyId: selectedStoryId,
        status
      })
    );
  };

  const layers = Object.values(selectedLayerGroup.layers).map((layer, index) => ({
    value: layer.id,
    title: `${t('editor.layer')} #${index + 1}`
  }));

  const handleAddLayer = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: getInitStoryParams(
          stories[selectedLayersGroupId].layers[selectedStoryId].position - 1,
          stories[selectedLayersGroupId].layers[selectedStoryId].layerData
        )
      })
    );
  };
  const handleChangeLayer = (id: string) => {
    dispatch(storiesSlice.actions.setActiveLayerId(id));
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
        <SettingsOpenSelect
          options={layers}
          value={selectedLayerGroup.activeLayerId}
          onChange={handleChangeLayer}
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
        {onDefaultLocale && (
          <SettingsBox.Field>
            <SettingsButton icon={<Icon name="copy" />} onClick={handleCopyStory}>
              {t('editor.duplicate')}
            </SettingsButton>
          </SettingsBox.Field>
        )}
        <SettingsBox.Field>
          <SettingsButton
            icon={<Icon name={isPublished ? 'archive' : 'publish'} />}
            onClick={() => handleChangeSatus(isPublished ? StoryStatus.DRAFT : StoryStatus.ACTIVE)}
          >
            {isPublished ? t('dashboard.stories.removeToDraft') : t('dashboard.stories.publish')}
          </SettingsButton>
        </SettingsBox.Field>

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

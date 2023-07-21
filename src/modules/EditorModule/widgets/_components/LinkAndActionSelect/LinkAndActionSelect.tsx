import {
  SettingsInputText,
  SettingsSelect,
  SettingsStoriesPreview
} from '@features/stories/editorSettings/components';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import { fetchCreateStory, Story } from '@features';
import { useParams } from 'react-router-dom';
import { useDebounce } from '@hooks';
import { IconStory, IconUrl } from '@components';
import { getActiveStories, getInitStoryParams } from '@utils';
import { StoryPreviewIcon } from '../StoryPreviewIcon';
import './LinkAndActionSelect.scss';

const b = block('LinkAndActionSelect');

interface LinkAndActionSelectProps {
  params: any;
  isActionFrist?: boolean;
  isOnlyAction?: boolean;
  onChangeLink?: (value: string) => void;
  onChangeStoryId: (value: string) => void;
}

type ValueType = {
  value: string;
  type: 'link' | 'story';
};

export const LinkAndActionSelect: React.FC<LinkAndActionSelectProps> = ({
  params,
  isActionFrist,
  isOnlyAction,
  onChangeLink,
  onChangeStoryId
}) => {
  const dispatch = useAppDispatch();

  const stories = useSelector((store: RootState) => store.stories.stories);
  const activeStories = getActiveStories(stories);
  const selectedLayersGroupId = useSelector(
    (store: RootState) => store.stories.editor.selectedLayersGroupId
  );
  const selectedStoryId = selectedLayersGroupId
    ? stories[selectedLayersGroupId].activeLayerId
    : null;

  const [currentValue, setCurrentValue] = useState<ValueType | null>(null);
  const currentValueDebounced = useDebounce(currentValue);

  const storiesToSelect = Object.values(activeStories).filter(
    (story) => story.id !== selectedStoryId
  );
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  const { t } = useTranslation();

  const { appId, groupId } = useParams<{
    groupId: string;
    appId: string;
  }>();

  const handleCreateStory = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: getInitStoryParams()
      })
    );
  };

  const actionOptions = [
    {
      value: 'link',
      title: t('editor.link')
    },
    {
      value: 'story',
      title: t('editor.openStory')
    }
    // {
    //   value: 'custom',
    //   title: t('editor.customField')
    // }
  ].filter((option) => !isOnlyAction || option.value === 'story');

  useEffect(() => {
    if (params.actionType === 'link' && params.url) {
      setCurrentValue({
        value: params.url,
        type: 'link'
      });
    } else if ((params.actionType === 'story' || isOnlyAction) && params.storyId) {
      setCurrentValue({
        value: params.storyId,
        type: 'story'
      });

      setSelectedStory(activeStories[params.storyId]);
    } else if (isActionFrist || isOnlyAction) {
      setSelectActionType('story');
    } else {
      setSelectActionType('link');
    }
  }, []);

  const [slelectActionType, setSelectActionType] = useState<string | null>(null);

  const handleChangeActionType = (option: string) => {
    setSelectActionType(option);

    setSelectedStory(null);
  };

  const handleStoryChoose = (storyId: string) => {
    setCurrentValue({
      value: storyId,
      type: 'story'
    });

    setSelectedStory(activeStories[storyId]);
    setSelectActionType(null);
  };

  const handleUrlChange = (url: string) => {
    setCurrentValue({
      value: url,
      type: 'link'
    });
  };

  useEffect(() => {
    if (currentValueDebounced) {
      if (currentValueDebounced.type === 'link' && onChangeLink) {
        onChangeLink(currentValueDebounced.value);
        setSelectActionType(null);
      }

      if (currentValueDebounced.type === 'story') {
        onChangeStoryId(currentValueDebounced.value);
      }
    }
  }, [currentValueDebounced]);

  const getDisplayValue = () => {
    if (slelectActionType === 'link') {
      return t('editor.linkPlaceholder');
    }

    if (slelectActionType === 'story') {
      return t('editor.selectStoryPlaceholder');
    }

    if (!currentValue) {
      if (params.url) {
        return params.url;
      }

      return params.storyId;
    }

    if (currentValue.type === 'story') {
      return `id${currentValue.value}}`;
    }

    return currentValue.value;
  };

  const getTitleIcon = () => {
    if (selectedStory) {
      return <StoryPreviewIcon story={selectedStory} />;
    }

    if (slelectActionType === 'link' || (params.url && params.actionType === 'link')) {
      return <IconUrl className={b('iconUrl').toString()} />;
    }

    if (slelectActionType === 'story') {
      return <IconStory className={b('iconStory').toString()} />;
    }

    return null;
  };

  return (
    <>
      <SettingsSelect
        className={b('select')}
        displayValue={getDisplayValue()}
        leftTitleChildren={getTitleIcon()}
        options={actionOptions}
        titleClassName={b('selectTitle')}
        value={slelectActionType}
        onChange={handleChangeActionType}
      />

      {slelectActionType === 'link' && (
        <SettingsInputText
          name="url"
          placeholder={t('editor.clickMePlaceholder')}
          value={currentValue?.type === 'link' ? currentValue.value : ''}
          onChange={(fieldName, urlValue) => handleUrlChange(urlValue)}
        />
      )}

      {slelectActionType === 'story' && (
        <SettingsStoriesPreview
          stories={storiesToSelect}
          onClick={handleStoryChoose}
          onCreateStory={handleCreateStory}
        />
      )}
    </>
  );
};

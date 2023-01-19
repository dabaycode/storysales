import {
  SettingsInputText,
  SettingsSelect,
  SettingsStoriesPreview
} from '@features/stories/editorSettings/components';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import block from 'bem-cn';
import { ClickMeWidgetParamsType } from '@modules';
import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import { fetchCreateStory, Story } from '@features';
import { DateTime } from 'luxon';
import { useParams } from 'react-router-dom';
import { useDebounce } from '@hooks';
import { IconStory, IconUrl } from '@components';
import { StoryPreviewIcon } from '../StoryPreviewIcon';

import './LinkAndActionSelect.scss';

const b = block('LinkAndActionSelect');

interface LinkAndActionSelectProps {
  params: ClickMeWidgetParamsType;
  isActionFrist?: boolean;
  onChangeLink: (value: string) => void;
  onChangeStoryId: (value: string) => void;
}

type ValueType = {
  value: string;
  type: 'link' | 'story';
};

export const LinkAndActionSelect: React.FC<LinkAndActionSelectProps> = ({
  params,
  isActionFrist,
  onChangeLink,
  onChangeStoryId
}) => {
  const dispatch = useAppDispatch();

  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedStoryId = useSelector((store: RootState) => store.stories.editor.selectedStoryId);

  const [currentValue, setCurrentValue] = useState<ValueType | null>(null);
  const currentValueDebounced = useDebounce(currentValue);

  const storiesToSelect = Object.values(stories).filter((story) => story.id !== selectedStoryId);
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
        story: {
          id: 'id',
          type: 'new',
          widgets: [],
          createdAt: DateTime.now().toSQL(),
          position: Object.values(stories).length + 1,
          background: {
            type: 'color',
            value: '#ffffff',
            isFilled: true
          }
        }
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
  ];

  useEffect(() => {
    if (params.actionType === 'link' && params.url) {
      setCurrentValue({
        value: params.url,
        type: 'link'
      });
    } else if (params.actionType === 'story' && params.storyId) {
      setCurrentValue({
        value: params.storyId,
        type: 'story'
      });

      setSelectedStory(stories[params.storyId]);
    } else if (isActionFrist) {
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

    setSelectedStory(stories[storyId]);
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
      if (currentValueDebounced.type === 'link') {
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
      return <IconUrl className={b('iconUrl')} />;
    }

    if (slelectActionType === 'story') {
      return <IconStory className={b('iconStory')} />;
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

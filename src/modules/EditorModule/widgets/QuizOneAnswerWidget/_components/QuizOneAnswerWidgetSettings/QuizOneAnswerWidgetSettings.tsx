import React, { useCallback, useState, useEffect } from 'react';
import { LinkAndActionSelect, QuizOneAnswerWidgetParamsType, SettingsBox } from '@modules';
import {
  SettingsTextarea,
  ControlGroup,
  SettingsInput,
  SettingAlignOnChangeType,
  SettingsAlign,
  SettingsAnswers,
  WidgetPositionType,
  WidgetPositionLimitsType,
  getAlignHorizontalPosition,
  getAlignVerticalPosition,
  STORY_POSITION,
  EmojiItemType,
  SettingsAnswersLeftChild
} from '@features';
import { RootState, useAppDispatch } from '@store';
import { fetchCreateStory, storiesSlice } from '@features/stories/storiesSlice';
import { useTranslation } from 'react-i18next';
import { EmojiData } from 'emoji-mart';
import { nanoid } from 'nanoid';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Icon, SwitchGroup } from '@components';
import { getInitStoryParams } from '@utils';

interface QuizOneAnswerWidgetSettingsProps {
  id: string;
  params: QuizOneAnswerWidgetParamsType;
  position: WidgetPositionType;
  onChangePosition(params: WidgetPositionType): void;
  onChange(params: QuizOneAnswerWidgetParamsType): void;
  positionLimits: WidgetPositionLimitsType;
}

export const QuizOneAnswerWidgetSettings: React.FC<QuizOneAnswerWidgetSettingsProps> = (props) => {
  const { params, position, positionLimits, onChange, onChangePosition } = props;

  const handleChangeAnswer = (id: string) => (event: any) => {
    onChange({
      ...params,
      answers: params.answers.map((answer) =>
        answer.id === id ? { ...answer, title: event.target.value } : answer
      )
    });
  };

  const [isEmojiChangeOpen, setEmojiChangeOpen] = useState<boolean>(false);

  const { t } = useTranslation();

  const handleChangeText = (value: string) => {
    onChange({
      ...params,
      title: value
    });
  };

  const handleAddAnswer = () => {
    onChange({
      ...params,
      answers: [
        ...params.answers,
        {
          id: nanoid(),
          title: `Answer ${params.answers.length + 1}`,
          emoji: { name: 'smile', unicode: '1f604' }
        }
      ]
    });
  };

  const handleChangeTitleHide = () => {
    onChange({
      ...params,
      isTitleHidden: !params.isTitleHidden
    });
  };

  const handleRemoveAnswer = (id: string) => () => {
    if (params.answers.length > 1) {
      onChange({
        ...params,
        answers: params.answers.filter((answer) => answer.id !== id)
      });
    }
  };

  const handleChangePosition = (field: string) => (value: any) => {
    if (positionLimits.keepRatio && positionLimits.ratioIndex) {
      if (field === 'width') {
        onChangePosition({
          ...position,
          width: value,
          realWidth: value,
          height: Math.round(value / positionLimits.ratioIndex),
          realHeight: Math.round(value / positionLimits.ratioIndex)
        });
      } else if (field === 'height') {
        onChangePosition({
          ...position,
          width: Math.round(value * positionLimits.ratioIndex),
          height: value,
          realHeight: value,
          realWidth: Math.round(value * positionLimits.ratioIndex)
        });
      }
    } else {
      onChangePosition({
        ...position,
        [field]: value
      });
    }
  };

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(storiesSlice.actions.setIsPickerOpen(isEmojiChangeOpen));
  }, [isEmojiChangeOpen, dispatch]);

  const handleChangeEmoji = (i: number) => (newEmoji: EmojiData) => {
    onChange({
      ...params,
      answers: params.answers.map((answer, index) => {
        if (index === i) {
          return {
            ...answer,
            // @ts-ignore
            emoji: { name: newEmoji.id, unicode: newEmoji.unified } as EmojiItemType
          };
        }
        return answer;
      })
    });
  };

  const handleAlignChange = (alignParams: SettingAlignOnChangeType) => {
    if (alignParams.horizontal) {
      onChangePosition(
        getAlignHorizontalPosition(alignParams.horizontal, position, STORY_POSITION)
      );
    } else if (alignParams.vertical) {
      onChangePosition(getAlignVerticalPosition(alignParams.vertical, position, STORY_POSITION));
    }
  };

  const handleDropChangeOpen = useCallback((isOpen: boolean) => {
    setEmojiChangeOpen(isOpen);
  }, []);

  const handleChangeStoryId = (id: string) => {
    onChange({
      ...params,
      storyId: id
    });
  };

  return (
    <>
      <SettingsBox.Group>
        <SettingsBox.Field>
          <SettingsAlign onChange={handleAlignChange} />
        </SettingsBox.Field>
      </SettingsBox.Group>
      <SettingsBox.Group title={t('editor.position')}>
        <SettingsBox.Field>
          <ControlGroup>
            <SettingsInput
              postfix="px"
              prefix="X"
              type="number"
              value={Math.round(position.x)}
              onChange={handleChangePosition('x')}
            />
            <SettingsInput
              postfix="px"
              prefix="Y"
              type="number"
              value={Math.round(position.y)}
              onChange={handleChangePosition('y')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <ControlGroup isLocked>
            <SettingsInput
              max={positionLimits.maxWidth}
              min={positionLimits.minWidth}
              postfix="px"
              prefix="W"
              type="number"
              value={position.width}
              onChange={handleChangePosition('width')}
            />
            <SettingsInput
              disabled
              postfix="px"
              prefix="H"
              type="number"
              value={position.realHeight}
              onChange={handleChangePosition('height')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field separate>
          <SettingsInput
            icon={<Icon name="angle" />}
            type="text"
            value={position.rotate ? Math.round(position.rotate) : 0}
            valuePostfix="°"
            onChange={handleChangePosition('rotate')}
          />
        </SettingsBox.Field>
      </SettingsBox.Group>
      <SettingsBox.Group title={t('editor.title')}>
        <SettingsTextarea isMarginBottom value={params.title} onChange={handleChangeText} />

        <SwitchGroup
          isChecked={params.isTitleHidden}
          label={t('editor.hideTitle')}
          onToggle={handleChangeTitleHide}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.answers')}>
        <SettingsAnswers
          answers={params.answers}
          handleAddAnswer={handleAddAnswer}
          handleChangeAnswer={handleChangeAnswer}
          handleChangeEmoji={handleChangeEmoji}
          handleDropChangeOpen={handleDropChangeOpen}
          handleRemoveAnswer={handleRemoveAnswer}
          isInputDisabled={false}
          leftChildType={SettingsAnswersLeftChild.EMOJI}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.storyAfterAnswer')}>
        <LinkAndActionSelect isOnlyAction params={params} onChangeStoryId={handleChangeStoryId} />
      </SettingsBox.Group>
    </>
  );
};

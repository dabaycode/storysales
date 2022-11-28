import React, { useCallback, useEffect } from 'react';
import block from 'bem-cn';
import './ChooseAnswerSettings.scss';
import { SettingsBox, WidgetThemes, WidgetThemesColor } from '@modules';
import {
  SettingsTextarea,
  ControlGroup,
  SettingsInput,
  SettingAlignOnChangeType,
  SettingsAlign
} from '@features/stories/editorSettings/components';
import {
  WidgetPositionType,
  WidgetPositionLimitsType,
  getAlignHorizontalPosition,
  getAlignVerticalPosition,
  STORY_POSITION
} from '@features';
import { useAppDispatch } from '@store';
import { storiesSlice } from '@features/stories/storiesSlice';
import { useTranslation } from 'react-i18next';
import { Icon } from '@components';
import { Drop } from '@custom';
import { useElementSize } from '@hooks';
import { ChooseAnswerParamsType } from '../../_types';

const b = block('ChooseAnswerSettings');

interface Props {
  id: string;
  params: ChooseAnswerParamsType;
  position: WidgetPositionType;
  onChangePosition(params: WidgetPositionType): void;
  onChange(params: ChooseAnswerParamsType): void;
  positionLimits: WidgetPositionLimitsType;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const ChooseAnswerSettings: React.FunctionComponent<Props> = (props) => {
  const { params, position, positionLimits, onChange, onChangePosition } = props;

  const handleChangeAnswer = (id: string) => (event: any) => {
    onChange({
      ...params,
      answers: params.answers.map((answer) =>
        answer.id === id ? { ...answer, title: event.target.value } : answer
      )
    });
  };

  const elementSize = useElementSize(props.id, position);

  const { t } = useTranslation();

  // const handleChangeMark = () => {
  //   onChange({ ...params, markCorrectAnswer: !params.markCorrectAnswer });
  // };

  const handleChangeText = (value: string) => {
    onChange({
      ...params,
      text: value
    });
  };

  const handleChangeColor = (color: string) => {
    onChange({ ...params, color });
  };

  const handleCheckAnswer = (id: string) => () => {
    onChange({ ...params, correct: id });
  };

  const handleAddAnswer = () => {
    onChange({
      ...params,
      answers: [
        ...params.answers,
        { id: ALPHABET[params.answers.length], title: `Answer ${params.answers.length}` }
      ]
    });
  };

  const handleRemoveAnswer = (id: string) => () => {
    if (params.answers.length > 1) {
      onChange({
        ...params,
        answers: params.answers
          .filter((answer) => answer.id !== id)
          .map((answer, i) => ({ ...answer, id: ALPHABET[i] }))
      });
    }
  };

  const handleChangePosition = (field: string) => (value: any) => {
    if (positionLimits.keepRatio && positionLimits.ratioIndex) {
      if (field === 'width') {
        onChangePosition({
          ...position,
          width: value,
          height: Math.round(value / positionLimits.ratioIndex)
        });
      } else if (field === 'height') {
        onChangePosition({
          ...position,
          width: Math.round(value * positionLimits.ratioIndex),
          height: value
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

  const handleDropOpen = useCallback(
    (isOpen: boolean) => {
      dispatch(storiesSlice.actions.setIsPickerOpen(isOpen));
    },
    [dispatch]
  );

  useEffect(() => {
    onChangePosition({
      ...position,
      realWidth: +position.width,
      realHeight: elementSize.height
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elementSize]);

  const handleAlignChange = (alignParams: SettingAlignOnChangeType) => {
    if (alignParams.horizontal) {
      onChangePosition(
        getAlignHorizontalPosition(alignParams.horizontal, position, STORY_POSITION)
      );
    } else if (alignParams.vertical) {
      onChangePosition(getAlignVerticalPosition(alignParams.vertical, position, STORY_POSITION));
    }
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
              value={elementSize.height}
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
        <SettingsTextarea value={params.text} onChange={handleChangeText} />
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.answers')}>
        <div className={b('answersList')}>
          {params.answers.map((answer) => (
            <div className={b('answerItem')} key={answer.id}>
              <button
                className={b('answerIdControl', { checked: params.correct === answer.id })}
                onClick={handleCheckAnswer(answer.id)}
              >
                {params.correct === answer.id ? <Icon name="check" variant="editor" /> : answer.id}
              </button>
              <input
                className={b('answerInput')}
                type="text"
                value={answer.title}
                onChange={handleChangeAnswer(answer.id)}
              />
              {params.answers.length > 1 && (
                <button className={b('removeBtn')} onClick={handleRemoveAnswer(answer.id)}>
                  <Icon className={b('remove-icon').toString()} color="#AFAFAF" name="delete" />
                </button>
              )}
            </div>
          ))}
          <button className={b('answerItem', { center: true })} onClick={handleAddAnswer}>
            <div className={b('btn')}>
              <Icon className={b('icon').toString()} name="add" variant="editor" />
            </div>
            <span className={b('addText')}>{t('editor.add')}</span>
          </button>
        </div>
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.themes')}>
        <Drop
          control={<WidgetThemesColor color={params.color} hasDarkBackground />}
          handleOpen={handleDropOpen}
        >
          <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
        </Drop>
      </SettingsBox.Group>
    </>
  );
};

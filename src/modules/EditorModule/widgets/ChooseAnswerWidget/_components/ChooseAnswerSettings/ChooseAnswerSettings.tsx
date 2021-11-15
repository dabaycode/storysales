import React from 'react';
import block from 'bem-cn';
import './ChooseAnswerSettings.scss';
import cn from 'classnames';
import { SettingsBox, WidgetThemes, WidgetThemesColor } from '@modules';
import { Icon, Input, SwitchButton } from '@components';
import { Drop } from '@custom';
import { ChooseAnswerParamsType } from '../../_types';

const b = block('ChooseAnswerSettings');

interface Props {
  params: ChooseAnswerParamsType;
  onChange(params: ChooseAnswerParamsType): void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const ChooseAnswerSettings: React.FunctionComponent<Props> = (props) => {
  const { params, onChange } = props;

  const handleChangeAnswer = (id: string) => (event: any) => {
    onChange({
      ...params,
      answers: params.answers.map((answer) =>
        answer.id === id ? { ...answer, title: event.target.value } : answer
      )
    });
  };

  const handleChangeMark = () => {
    onChange({ ...params, markCorrectAnswer: !params.markCorrectAnswer });
  };

  const handleChangeText = ({ value }: any) => {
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
    onChange({
      ...params,
      answers: params.answers
        .filter((answer) => answer.id !== id)
        .map((answer, i) => ({ ...answer, id: ALPHABET[i] }))
    });
  };

  return (
    <>
      {/* <SettingsBox.Group title="CORRECT ANSWER">
        <SwitchButton
          className={b('withBorder').toString()}
          color="black"
          id="markCorrectAnswer"
          label="Mark Correct Answer"
          name="customSwitch"
          size="sm"
          value={params.markCorrectAnswer}
          onClick={handleChangeMark}
        />
      </SettingsBox.Group> */}

      <SettingsBox.Group title="Title">
        <Input
          className={cn('box-textarea', b('textWrapper').toString())}
          color="black"
          inputClassName={b('text').toString()}
          resize="none"
          rows={2}
          type="textarea"
          value={params.text}
          onChange={handleChangeText}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title="Answers">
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
              <button className={b('removeBtn')} onClick={handleRemoveAnswer(answer.id)}>
                <Icon className={b('remove-icon').toString()} color="#AFAFAF" name="delete" />
              </button>
            </div>
          ))}
          <button className={b('answerItem', { center: true })} onClick={handleAddAnswer}>
            <div className={b('btn')}>
              <Icon className={b('icon').toString()} name="add" variant="editor" />
            </div>
            <span className={b('addText')}>Add</span>
          </button>
        </div>
      </SettingsBox.Group>

      <SettingsBox.Group title="Themes">
        <Drop control={<WidgetThemesColor color={params.color} hasDarkBackground />}>
          <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
        </Drop>
      </SettingsBox.Group>
    </>
  );
};

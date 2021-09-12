import React from 'react';
import block from 'bem-cn';
import './ChooseAnswerControl.scss';
import { ChooseAnswerParamsType } from '../../_types';

const b = block('ChooseAnswerControl');

interface Props {
  params: ChooseAnswerParamsType;
}

export const ChooseAnswerControl: React.FunctionComponent<Props> = (props) => {
  const { params } = props;

  const handleToggleAnswer = (id: string) => () => {};

  return (
    <div className={b({ color: params.color })}>
      <div className={b('header')}>{params.text}</div>
      <div className={b('answers')}>
        {params.answers.map((answer) => (
          <div className={b('answer')} key={answer.id}>
            <button className={b('answerId')} onClick={handleToggleAnswer(answer.id)}>
              {`${answer.id}`}
            </button>
            <div className={b('answerTitle')}>{answer.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

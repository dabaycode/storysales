import { WidgetPositionLimitsType, WidgetPositionType } from '@features';
import { calculateElementSize, QuizOneAnswerWidgetParamsType } from '@modules';
import block from 'bem-cn';
import { Emoji } from 'emoji-mart';
import React, { useCallback, useMemo } from 'react';

import './QuizOneAnswerWidgetControl.scss';

const b = block('QuizOneAnswerWidgetControl');

interface QuizOneAnswerWidgetControlPropsType {
  params: QuizOneAnswerWidgetParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
}

const INIT_ELEMENT_STYLES = {
  title: {
    fontSize: 14,
    marginBottom: 16
  },
  answers: {
    gap: 10
  },
  answer: {
    padding: 10,
    gap: 10,
    borderRadius: 20
  },
  emoji: {
    width: 17
  },
  answerTitle: {
    fontSize: 11
  }
};

export const QuizOneAnswerWidgetControl = React.memo(
  (props: QuizOneAnswerWidgetControlPropsType) => {
    const { title, color, answers, isTitleHidden } = props.params;
    const { position, positionLimits } = props;

    const calculate = useCallback(
      (size) => {
        if (position && positionLimits) {
          return calculateElementSize(position, positionLimits, size);
        }

        return size;
      },
      [position, positionLimits]
    );

    const elementSizes = useMemo(
      () => ({
        title: {
          fontSize: calculate(INIT_ELEMENT_STYLES.title.fontSize),
          marginBottom: calculate(INIT_ELEMENT_STYLES.title.marginBottom)
        },
        answers: {
          gap: calculate(INIT_ELEMENT_STYLES.answers.gap)
        },
        answer: {
          gap: calculate(INIT_ELEMENT_STYLES.answer.gap),
          borderRadius: calculate(INIT_ELEMENT_STYLES.answer.borderRadius),
          padding: calculate(INIT_ELEMENT_STYLES.answer.padding)
        },
        emoji: {
          width: calculate(INIT_ELEMENT_STYLES.emoji.width)
        },
        answerTitle: {
          fontSize: calculate(INIT_ELEMENT_STYLES.answerTitle.fontSize)
        }
      }),
      [calculate]
    );

    return (
      <div className={b()}>
        {!isTitleHidden && (
          <div className={b('title')} style={elementSizes.title}>
            {title}
          </div>
        )}
        <div className={b('answers')} style={elementSizes.answers}>
          {answers.map((answer) => (
            <div className={b('answer')} key={answer.id} style={elementSizes.answer}>
              {answer.emoji && (
                <Emoji emoji={answer.emoji?.name} set="apple" size={elementSizes.emoji.width} />
              )}
              <p className={b('answerTitle')} style={elementSizes.answerTitle}>
                {answer.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

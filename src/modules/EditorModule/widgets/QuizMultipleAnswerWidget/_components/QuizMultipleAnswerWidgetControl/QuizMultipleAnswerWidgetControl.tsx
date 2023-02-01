import { WidgetPositionLimitsType, WidgetPositionType } from '@features';
import { calculateElementSize, QuizMultipleAnswerWidgetParamsType } from '@modules';
import block from 'bem-cn';
import { Emoji } from 'emoji-mart';
import React, { useCallback, useMemo } from 'react';

import './QuizMultipleAnswerWidgetControl.scss';

const b = block('QuizMultipleAnswerWidgetControl');

interface QuizMultipleAnswerWidgetControlPropsType {
  params: QuizMultipleAnswerWidgetParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
}

const INIT_ELEMENT_STYLES = {
  title: {
    fontSize: 14,
    marginBottom: 16
  },
  answers: {
    gap: 5
  },
  answer: {
    padding: 5,
    gap: 5,
    borderRadius: 20
  },
  emoji: {
    width: 11
  },
  answerTitle: {
    fontSize: 8
  }
};

export const QuizMultipleAnswerWidgetControl = React.memo(
  (props: QuizMultipleAnswerWidgetControlPropsType) => {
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
            <div
              className={b('answer', { noGap: !answer.title.length })}
              key={answer.id}
              style={elementSizes.answer}
            >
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

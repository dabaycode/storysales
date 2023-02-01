import { WidgetPositionLimitsType, WidgetPositionType } from '@features';
import { calculateElementSize, QuizMultipleAnswerWithImageWidgetParamsType } from '@modules';
import block from 'bem-cn';
import React, { useCallback, useMemo } from 'react';

import './QuizMultipleAnswerWithImageWidgetControl.scss';

const b = block('QuizMultipleAnswerWithImageWidgetControl');

interface QuizMultipleAnswerWithImageWidgetControlPropsType {
  params: QuizMultipleAnswerWithImageWidgetParamsType;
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
    padding: 4,
    gap: 5,
    borderRadius: 5
  },
  emoji: {
    width: 11
  },
  answerTitle: {
    fontSize: 11
  }
};

export const QuizMultipleAnswerWithImageWidgetControl = React.memo(
  (props: QuizMultipleAnswerWithImageWidgetControlPropsType) => {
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
              <div
                className={b('answerImgContainer')}
                style={{
                  backgroundImage: answer.image ? `url(${answer.image.url})` : ''
                }}
              />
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

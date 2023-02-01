import React, { useCallback, useMemo } from 'react';
import block from 'bem-cn';
import { WidgetPositionType, WidgetPositionLimitsType } from '@features';
import { calculateElementSize } from '@modules/EditorModule/utils';
import './ChooseAnswerControl.scss';
import { ChooseAnswerParamsType } from '../../_types';

const b = block('ChooseAnswerControl');

interface ChooseAnswerControlProps {
  params: ChooseAnswerParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
}

const INIT_ELEMENT_STYLES = {
  widget: {
    borderRadius: 10
  },
  header: {
    fontSize: 12,
    paddingTop: 13,
    paddingBottom: 13
  },
  answers: {
    padding: 12
  },
  answer: {
    padding: 8,
    marginBottom: 6
  },
  answerId: {
    width: 18,
    height: 18,
    marginRight: 8,
    fontSize: 10
  },
  answerTitle: {
    fontSize: 10
  }
};

export const ChooseAnswerControl: React.FC<ChooseAnswerControlProps> = (props) => {
  const { params, position, positionLimits } = props;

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
      widget: {
        borderRadius: calculate(INIT_ELEMENT_STYLES.widget.borderRadius)
      },
      header: {
        fontSize: calculate(INIT_ELEMENT_STYLES.header.fontSize),
        paddingTop: calculate(INIT_ELEMENT_STYLES.header.paddingTop),
        paddingBottom: calculate(INIT_ELEMENT_STYLES.header.paddingBottom)
      },
      answers: {
        padding: calculate(INIT_ELEMENT_STYLES.answers.padding)
      },
      answer: {
        padding: calculate(INIT_ELEMENT_STYLES.answer.padding),
        marginBottom: calculate(INIT_ELEMENT_STYLES.answer.marginBottom)
      },
      answerId: {
        width: calculate(INIT_ELEMENT_STYLES.answerId.width),
        height: calculate(INIT_ELEMENT_STYLES.answerId.height),
        marginRight: calculate(INIT_ELEMENT_STYLES.answerId.marginRight),
        fontSize: calculate(INIT_ELEMENT_STYLES.answerId.fontSize)
      },
      answerTitle: {
        fontSize: calculate(INIT_ELEMENT_STYLES.answerTitle.fontSize)
      }
    }),
    [calculate]
  );

  const handleToggleAnswer = (id: string) => () => { };

  return (
    <div className={b({ color: params.color })} style={elementSizes.widget}>
      {!params.isTitleHidden && (
        <div className={b('header')} style={elementSizes.header}>
          {params.text}
        </div>
      )}
      <div className={b('answers')} style={elementSizes.answers}>
        {params.answers.map((answer) => (
          <div className={b('answer')} key={answer.id} style={elementSizes.answer}>
            <button
              className={b('answerId')}
              style={elementSizes.answerId}
              onClick={handleToggleAnswer(answer.id)}
            >
              {`${answer.id}`}
            </button>
            <div className={b('answerTitle')} style={elementSizes.answerTitle}>
              {answer.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

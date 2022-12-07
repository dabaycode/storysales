import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { WidgetPositionType, WidgetPositionLimitsType } from '@features';
import { calculateElementSize } from '@modules/EditorModule/utils';
import { QuestionWidgetParamsType } from '../../_types';
import './QuestionWidgetControl.scss';

const CLASS_NAME = 'QuestionWidgetControl';

type PropsType = {
  value?: 'confirm' | 'decline' | '';
  params: QuestionWidgetParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
  onChange?: (params: any) => void;
};

const INIT_ELEMENT_STYLES = {
  text: {
    fontSize: 14,
    marginBottom: 10
  },
  button: {
    height: 50,
    fontSize: 24,
    borderRadius: 10
  }
};

export const QuestionWidgetControl = memo(
  ({
    value = '',
    params: { question = '', confirm = 'yes', decline = 'no', isTitleHidden },
    position,
    positionLimits,
    onChange
  }: PropsType) => {
    const handleChange = ({ target }: any) => {
      if (onChange) {
        onChange({ value: target.id });
      }
    };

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
        text: {
          fontSize: calculate(INIT_ELEMENT_STYLES.text.fontSize),
          marginBottom: calculate(INIT_ELEMENT_STYLES.text.marginBottom)
        },
        button: {
          height: calculate(INIT_ELEMENT_STYLES.button.height),
          fontSize: calculate(INIT_ELEMENT_STYLES.button.fontSize),
          borderRadius: calculate(INIT_ELEMENT_STYLES.button.borderRadius)
        }
      }),
      [calculate]
    );

    return (
      <div className={cn(CLASS_NAME)}>
        {!isTitleHidden && (
          <div className={cn(`${CLASS_NAME}__question`)} style={elementSizes.text}>
            {question}
          </div>
        )}

        <div
          className={cn(`${CLASS_NAME}__buttons`)}
          style={{ borderRadius: elementSizes.button.borderRadius }}
        >
          <button
            className={cn(`${CLASS_NAME}__confirm`, {
              [`${CLASS_NAME}__confirm--isActive`]: value === 'confirm'
            })}
            id="confirm"
            style={{ height: elementSizes.button.height, fontSize: elementSizes.button.fontSize }}
            type="button"
            onClick={handleChange}
          >
            {confirm}
          </button>
          <button
            className={cn(`${CLASS_NAME}__decline`, {
              [`${CLASS_NAME}__decline--isActive`]: value === 'decline'
            })}
            id="decline"
            style={{ height: elementSizes.button.height, fontSize: elementSizes.button.fontSize }}
            type="button"
            onClick={handleChange}
          >
            {decline}
          </button>
        </div>
      </div>
    );
  }
);

QuestionWidgetControl.displayName = 'QuestionWidgetControl';

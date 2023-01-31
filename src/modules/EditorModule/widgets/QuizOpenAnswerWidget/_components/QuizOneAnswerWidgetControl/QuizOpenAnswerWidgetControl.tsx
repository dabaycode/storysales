import { WidgetPositionLimitsType, WidgetPositionType } from '@features';
import { calculateElementSize } from '@modules';
import block from 'bem-cn';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { QuizOpenAnswerWidgetParamsType } from '../../types';

import './QuizOpenAnswerWidgetControl.scss';

const b = block('QuizOpenAnswerWidgetControl');

interface QuizOpenAnswerWidgetControlPropsType {
  params: QuizOpenAnswerWidgetParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
}

const INIT_ELEMENT_STYLES = {
  title: {
    fontSize: 14,
    marginBottom: 16
  },
  input: {
    fontSize: 11,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 20
  }
};

export const QuizOpenAnswerWidgetControl = React.memo(
  (props: QuizOpenAnswerWidgetControlPropsType) => {
    const { title, isTitleHidden } = props.params;
    const { position, positionLimits } = props;

    const { t } = useTranslation();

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
        input: {
          fontSize: calculate(INIT_ELEMENT_STYLES.input.fontSize),
          paddingVertical: calculate(INIT_ELEMENT_STYLES.input.paddingVertical),
          paddingHorizontal: calculate(INIT_ELEMENT_STYLES.input.paddingHorizontal),
          borderRadius: calculate(INIT_ELEMENT_STYLES.input.borderRadius)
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
        <input
          className={b('input')}
          disabled
          placeholder={t('form.enterTextPlaceholder')}
          style={{
            fontSize: elementSizes.input.fontSize,
            paddingTop: elementSizes.input.paddingVertical,
            paddingBottom: elementSizes.input.paddingVertical,
            paddingLeft: elementSizes.input.paddingHorizontal,
            paddingRight: elementSizes.input.paddingHorizontal,
            borderRadius: elementSizes.input.borderRadius
          }}
        />
      </div>
    );
  }
);

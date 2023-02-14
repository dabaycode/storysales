import { WidgetPositionLimitsType, WidgetPositionType } from '@features';
import { calculateElementSize, QuizRateWidgetParamsType } from '@modules';
import block from 'bem-cn';
import React, { useCallback, useMemo } from 'react';
import { IconRateStar } from '@components';

import './QuizRateWidgetControl.scss';

const b = block('QuizRateWidgetControl');

interface QuizRateWidgetControlPropsType {
  params: QuizRateWidgetParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
}

const INIT_ELEMENT_STYLES = {
  title: {
    fontSize: 14,
    marginBottom: 16
  },
  stars: {
    gap: 10
  }
};

export const QuizRateWidgetControl = React.memo((props: QuizRateWidgetControlPropsType) => {
  const { title, isTitleHidden } = props.params;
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
      stars: {
        gap: calculate(INIT_ELEMENT_STYLES.stars.gap)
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
      <div
        className={b('starsContainer')}
        style={{
          gap: elementSizes.stars.gap
        }}
      >
        {Array.from(Array(5)).map(() => (
          <div className={b('starItem')}>
            <IconRateStar className={b('star').toString()} />
          </div>
        ))}
      </div>
    </div>
  );
});

import React, { memo } from 'react';
import cn from 'classnames';
import { SwipeUpWidgetParamsType } from '../../_types';

const CLASS_NAME = 'SwipeUpWidgetControl';

type PropsType = {
  isReadOnly: boolean;
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidgetControl = memo(({ isReadOnly, params }: PropsType) => {
  if (isReadOnly) {
    <div
      className={cn(CLASS_NAME, {
        [`${CLASS_NAME}--isReadOnly`]: isReadOnly
      })}
    >
      SwipeUpWidgetControl
    </div>;
  }
  return <div className={cn(CLASS_NAME)}>SwipeUpWidgetControl</div>;
});

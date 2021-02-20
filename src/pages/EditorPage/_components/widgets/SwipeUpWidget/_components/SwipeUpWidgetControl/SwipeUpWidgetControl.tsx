import React, { memo } from 'react';
import cn from 'classnames';
import { SwipeUpWidgetParamsType } from '../../_types';
import './SwipeUpWidgetControl.scss';

const CLASS_NAME = 'SwipeUpWidgetControl';

type PropsType = {
  isReadOnly?: boolean;
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidgetControl = memo(
  ({ isReadOnly = false, params: { text = '', ...styles } }: PropsType) => {
    if (isReadOnly) {
      <div
        className={cn(CLASS_NAME, {
          [`${CLASS_NAME}--isReadOnly`]: isReadOnly
        })}
        style={styles}
      >
        {text}
      </div>;
    }
    return (
      <div className={cn(CLASS_NAME)} style={styles}>
        {text}
      </div>
    );
  }
);

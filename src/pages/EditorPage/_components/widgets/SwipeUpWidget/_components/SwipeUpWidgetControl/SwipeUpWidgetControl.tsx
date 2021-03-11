import React, { memo } from 'react';
import cn from 'classnames';
import { SwipeUpWidgetParamsType } from '../../_types';
import './SwipeUpWidgetControl.scss';

const CLASS_NAME = 'SwipeUpWidgetControl';

type PropsType = {
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidgetControl = memo(
  ({
    params: {
      text = '',
      icon: { MaterialIcon },
      ...styles
    }
  }: PropsType) => (
    <div className={cn(CLASS_NAME)} style={styles}>
      <div className={cn(`${CLASS_NAME}__icon`)}>
        <MaterialIcon color={styles.color} />
      </div>
      {text}
    </div>
  )
);

SwipeUpWidgetControl.displayName = 'SwipeUpWidgetControl';

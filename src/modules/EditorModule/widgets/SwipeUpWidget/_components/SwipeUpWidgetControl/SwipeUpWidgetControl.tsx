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
      fontSize,
      fontFamily,
      color
    }
  }: PropsType) => (
    <div className={cn(CLASS_NAME)} style={{ fontFamily, fontSize: `${fontSize}px`, color }}>
      <div className={cn(`${CLASS_NAME}__icon`)}>
        <MaterialIcon color={color} />
      </div>
      {text}
    </div>
  )
);

SwipeUpWidgetControl.displayName = 'SwipeUpWidgetControl';

import React, { memo } from 'react';
import cn from 'classnames';
import { MaterialIcon } from '@components/MaterialIcon';
import { SwipeUpWidgetParamsType } from '../../_types';
import './SwipeUpWidgetControl.scss';

const CLASS_NAME = 'SwipeUpWidgetControl';

type PropsType = {
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidgetControl = ({ params }: PropsType) => (
  <div
    className={cn(CLASS_NAME)}
    style={{
      fontFamily: params.fontFamily,
      fontSize: `${params.fontSize}px`,
      color: params.color
    }}
  >
    <div className={cn(`${CLASS_NAME}__icon`)}>
      <MaterialIcon color={params.color} name={params.icon.name} />
    </div>
    {params.text}
  </div>
);

SwipeUpWidgetControl.displayName = 'SwipeUpWidgetControl';

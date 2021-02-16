import React, { memo } from 'react';
import cn from 'classnames';
import { SwipeUpWidgetParamsType } from '../../_types';

const CLASS_NAME = 'SwipeUpWidgetControl';

type PropsType = {
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidgetControl = memo(({ params }: PropsType) => (
  <div className={cn(CLASS_NAME)}>SwipeUpWidgetControl</div>
));

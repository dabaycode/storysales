import React, { memo } from 'react';
import cn from 'classnames';

const CLASS_NAME = 'TextWidgetControl';

type PropsType = {
  value: string;
};

export const TextWidgetControl = memo(({ value }: PropsType) => {
  console.log('TextWidgetControl', value);

  return <div className={cn(CLASS_NAME)}>{value}</div>;
});

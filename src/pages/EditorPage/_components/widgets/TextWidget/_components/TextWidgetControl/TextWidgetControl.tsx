import React, { memo } from 'react';
import cn from 'classnames';

const CLASS_NAME = 'TextWidgetControl';

type PropsType = {
  params: any;
};

export const TextWidgetControl = memo(({ params: { text, ...rest } }: PropsType) => (
  <div className={cn(CLASS_NAME)} style={rest}>
    {text}
  </div>
));

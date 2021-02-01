import React from 'react';
import cn from 'classnames';
import './SliderThumb.scss';

const CLASS_NAME = 'SliderThumb';

export const SliderThumb = (props: any, state) => {
  const { className, ...rest } = props;

  return (
    <div className={cn(className, CLASS_NAME)} {...rest}>
      {state.valueNow}
    </div>
  );
};

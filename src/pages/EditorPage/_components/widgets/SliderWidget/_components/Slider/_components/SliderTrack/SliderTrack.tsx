import React from 'react';
import cn from 'classnames';
import './SliderTrack.scss';

const CLASS_NAME = 'SliderTrack';

export const SliderTrack = (props: any, state: any) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(className, CLASS_NAME, {
        [`${CLASS_NAME}--selected`]: state.index === 1
      })}
      {...rest}
    />
  );
};

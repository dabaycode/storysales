import React, { useCallback } from 'react';
import cn from 'classnames';
import './SliderWidgetControl.scss';
import { Slider } from '../Slider';

const CLASS_NAME = 'SliderWidgetControl';

type PropsType = {
  value: number | string;
  params: {
    color: string;
    text?: string;
  };
  onChange: (params: any) => void;
};

export const SliderWidgetControl = ({
  value,
  params: { color = 'white', text = '' },
  onChange
}: PropsType) => {
  const handleChange = useCallback((newValue) => onChange(newValue), [onChange]);
  return (
    <div
      className={cn(CLASS_NAME, {
        [`${CLASS_NAME}--${color}`]: Boolean(color)
      })}
    >
      <div className={cn(`${CLASS_NAME}__text`)}>{text}</div>
      <div className={cn(`${CLASS_NAME}__slider`)}>
        <Slider value={value} onChange={handleChange} />
      </div>
    </div>
  );
};

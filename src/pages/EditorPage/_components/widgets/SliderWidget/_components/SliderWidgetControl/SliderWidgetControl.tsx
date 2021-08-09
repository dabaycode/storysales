import React from 'react';
import cn from 'classnames';
import { Slider } from '../Slider';
import './SliderWidgetControl.scss';
import { SliderWidgetParamsType } from '../../_types';

const CLASS_NAME = 'SliderWidgetControl';

type PropsType = {
  params: SliderWidgetParamsType;
  onChange: (params: SliderWidgetParamsType) => void;
};

export const SliderWidgetControl = ({
  params: { emoji, color, text, value },
  onChange
}: PropsType) => (
  <div
    className={cn(CLASS_NAME, {
      [`${CLASS_NAME}--${color}`]: Boolean(color)
    })}
  >
    <div
      className={cn(`${CLASS_NAME}__text`, {
        [`${CLASS_NAME}__text--white`]: color !== 'white'
      })}
    >
      {text}
    </div>
    <div className={cn(`${CLASS_NAME}__slider`)}>
      <Slider emoji={emoji} value={value} onChange={onChange} />
    </div>
  </div>
);

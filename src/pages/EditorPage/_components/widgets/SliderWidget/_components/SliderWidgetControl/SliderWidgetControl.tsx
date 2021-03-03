import React from 'react';
import cn from 'classnames';
import { Slider } from '../Slider';
import './SliderWidgetControl.scss';
import { SliderWidgetParamsType } from '../../_types';

const CLASS_NAME = 'SliderWidgetControl';

type PropsType = {
  value: number | string;
  params: SliderWidgetParamsType;
  onChange: (params: any) => void;
};

export const SliderWidgetControl = ({
  value,
  params: { emoji, color = 'white', text = '' },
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

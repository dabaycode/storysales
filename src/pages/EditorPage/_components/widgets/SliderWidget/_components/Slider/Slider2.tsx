import React, { memo, useCallback } from 'react';
import ReactSlider from 'react-slider';
import cn from 'classnames';
import './Slider.scss';
import { SliderThumb, SliderTrack } from './_components';

type PropsType = {
  value: number | string;
  onChange: (params: any) => void;
  min?: number;
  max?: number;
  customThumb?: React.ReactNode;
};

const CLASS_NAME = 'Slider';

export const Slider = memo(({ value, min, max, onChange, customThumb: CustomThumb }: PropsType) => {
  const handleChange = useCallback(
    (...params) => {
      console.log('Slider handleChange', params);

      onChange(params);
    },
    [onChange]
  );

  return (
    <div className={cn(CLASS_NAME)}>
      <ReactSlider
        max={max}
        min={min}
        onChange={handleChange}
        renderThumb={CustomThumb || SliderThumb}
        renderTrack={SliderTrack}
        value={[value]}
      />
    </div>
  );
});

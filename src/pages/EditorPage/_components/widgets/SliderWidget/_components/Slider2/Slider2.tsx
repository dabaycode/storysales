import React, { memo, useCallback } from 'react';
import ReactSlider from 'react-slider';
import cn from 'classnames';
import './Slider2.scss';
import { SliderThumb, SliderTrack } from './_components';

type PropsType = {
  value: number | string;
  onChange: (params: any) => void;
  min?: number;
  max?: number;
  customThumb?: React.ReactNode;
};

const CLASS_NAME = 'Slider2';

export const Slider2 = memo(
  ({ value, min, max, onChange, customThumb: CustomThumb }: PropsType) => {
    const handleChange = useCallback(
      (...params) => {
        console.log('Slider2 handleChange', params);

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
  }
);

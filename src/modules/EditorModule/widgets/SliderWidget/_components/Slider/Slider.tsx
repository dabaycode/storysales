import React, { memo, useCallback } from 'react';
import ReactSlider from 'react-slider';
import cn from 'classnames';
import { Emoji } from 'emoji-mart';
import { SliderTrack } from './_components';
// import { SliderWidgetParamsType } from '../../_types';
import './Slider.scss';

type PropsType = {
  value: number;
  onChange?: (params: any) => void;
  min?: number;
  max?: number;
  // emoji: SliderWidgetParamsType;
  emoji: string;
};

const CLASS_NAME = 'Slider';

export const Slider = memo(({ value = 50, emoji, min = 0, max, onChange }: PropsType) => {
  const handleChange = useCallback(
    (params) => {
      onChange && onChange(params);
    },
    [onChange]
  );

  const Thumb = useCallback(
    (props: any) => (
      <div
        {...props}
        className={cn(`${CLASS_NAME}__thumb`)}
        id={props.key}
        role="button"
        tabIndex="0"
        onClick={(e) => e.stopPropagation()}
        onKeyUp={(e) => e.stopPropagation()}
      >
        {/* <Emoji emoji={emoji} set="apple" size={34} theme="dark" /> */}
        <Emoji emoji={emoji} set="apple" size={34} />
      </div>
    ),
    [emoji]
  );

  return (
    <div className={cn(CLASS_NAME)}>
      <ReactSlider
        disabled
        max={max}
        min={min}
        renderThumb={Thumb}
        renderTrack={SliderTrack}
        value={[value]}
        onChange={handleChange}
      />
    </div>
  );
});

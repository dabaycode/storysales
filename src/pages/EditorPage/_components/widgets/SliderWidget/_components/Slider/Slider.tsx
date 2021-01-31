import React, { forwardRef, useCallback, useState } from 'react';
import classNames from 'classnames';
import { SliderInput } from './_components/SliderInput/SliderInput';
import { SliderSize, SliderVariant } from './_types';

const DEFAULT_CLASS_PREFIX = 'range-slider';

type PropsType = {
  value: number | string;
  onChange: () => void;
  onAfterChange: (params: any) => void;
  min: number;
  max: number;
  step: number;
  disabled: boolean;
  size: SliderSize;
  variant: SliderVariant;
  // inputProps: any;
  // tooltip: 'auto' | 'on' | 'off';
  // tooltipPlacement: 'top' | 'bottom';
  // getTooltipLabel: () => void;
  // tooltipStyle: any;
  // tooltipProps: any;
  className: string;
  // ref: any;
  bsPrefix: string;
};

export const Slider = forwardRef(
  (
    {
      size,
      disabled = false,
      value,
      onChange = () => {},
      onAfterChange = () => {},
      min = 0,
      max = 100,
      step = 1,
      variant = 'primary',
      // inputProps = {},
      // tooltip = 'auto',
      // tooltipPlacement = 'bottom',
      // getTooltipLabel,
      // tooltipStyle = {},
      // tooltipProps = {},
      bsPrefix,
      className
    }: PropsType,
    ref
  ) => {
    const [prevValue, setPrevValue] = useState();

    const prefix = bsPrefix || DEFAULT_CLASS_PREFIX;

    // const { onMouseUp, onTouchEnd, ...restInputProps } = inputProps;

    const onMouseUpOrTouchEnd = useCallback(
      (event) => {
        if (prevValue !== event.target.value) {
          onAfterChange({ event, value: event.target.valueAsNumber });
        }

        setPrevValue(event.target.value);
      },
      [prevValue, onAfterChange]
    );

    const wrapClasses = classNames(`${prefix}__wrap`, size && `${prefix}__wrap--${size}`);

    // const isTooltip = tooltip === 'auto' || tooltip === 'on';

    // const tooltipClasses = classNames(
    //   `${prefix}__tooltip`,
    //   isTooltip && `${prefix}__tooltip--${tooltip}`,
    //   tooltipPlacement && `${prefix}__tooltip--${tooltipPlacement}`,
    //   disabled && `${prefix}__tooltip--disabled`
    // );

    // const thumbRadius = size === 'sm' ? 8 : size === 'lg' ? 12 : 10;
    // const fract = (value - min) / (max - min);
    // const fractFromCentre = (fract - 0.5) * 2;
    // const percentLeft = fract * 100;
    // const adjustment = fractFromCentre * -thumbRadius; // Half thumb width

    return (
      <div className={wrapClasses}>
        <SliderInput
          ref={ref}
          className={classNames(
            className,
            prefix,
            size && `${prefix}--${size}`,
            disabled && 'disabled',
            variant && `${prefix}--${variant}`
          )}
          isDisabled={disabled}
          max={max}
          min={min}
          onChange={onChange}
          onMouseUpOrTouchEnd={onMouseUpOrTouchEnd}
          step={step}
          value={value}
          // onTouchEnd={onTouchEnd}
          // onMouseUp={onMouseUp}
          // {...restInputProps}
        />

        {/* {isTooltip && (
          <div
            className={tooltipClasses}
            style={{
              ...(tooltipStyle || {}),
              left: `calc(${percentLeft}% + ${adjustment}px)`
            }}
            {...tooltipProps}
          >
            <div className={`${prefix}__tooltip__label`}>
              {getTooltipLabel ? getTooltipLabel(value) : value}
            </div>

            <div className={`${prefix}__tooltip__arrow`} />
          </div>
        )} */}
      </div>
    );
  }
);

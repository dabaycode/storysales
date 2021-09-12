import React, { memo, useCallback } from 'react';
import cn from 'classnames';
// import { Input } from '@components';
import { Input, Select } from '@custom';
import {
  BorderRadiusIcon,
  BoxContainerWidgetSettings,
  ColorPicker,
  DropIcon,
  ThicknessIcon
} from '..';
import { ShapeWidgetChangeParamsType, ShapeWidgetParamsType } from './_types';

import './ShapeWidgetDropdown.scss';

const CLASS_NAME = 'ShapeWidgetDropdown';

type PropsType = {
  onChange: ShapeWidgetChangeParamsType;
  opacities: Array<string>;
  params: ShapeWidgetParamsType;
  withBorderRadius?: boolean;
};

export const ShapeWidgetDropdown = memo(
  ({
    opacities,
    params,
    params: {
      fillColor,
      fillBorderRadius,
      fillOpacity,
      strokeThickness,
      strokeColor,
      strokeOpacity
    },
    withBorderRadius = false,
    onChange
  }: PropsType) => {
    const handleChange = useCallback(
      ({ fieldName, value }) => {
        onChange({ ...params, [fieldName]: value });
      },
      [params, onChange]
    );

    return (
      <BoxContainerWidgetSettings className={cn(`${CLASS_NAME}`)}>
        <div className={cn(`${CLASS_NAME}__title`)}>FILL</div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <ColorPicker
            buttonClassName={cn(`${CLASS_NAME}__fill-color`)}
            fieldName="fillColor"
            value={fillColor}
            onChange={handleChange}
          />
          {withBorderRadius && (
            <Input
              className={cn(`${CLASS_NAME}__fill-border-radius`)}
              fieldName="fillBorderRadius"
              leftIcon={BorderRadiusIcon}
              max={500}
              min={0}
              type="number"
              value={fillBorderRadius}
              withScrubber
              onChange={handleChange}
            />
          )}
          <Input
            className={cn(`${CLASS_NAME}__fill-opacity`)}
            fieldName="fillOpacity"
            leftIcon={DropIcon}
            type="number"
            value={fillOpacity}
            withScrubber
            onChange={handleChange}
          />
        </div>
        <div className={cn(`${CLASS_NAME}__title`)}>STROKE</div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <Input
            className={cn(`${CLASS_NAME}__stroke-thickness`)}
            fieldName="strokeThickness"
            leftIcon={ThicknessIcon}
            max={100}
            type="number"
            value={strokeThickness}
            withScrubber
            onChange={handleChange}
          />
          <Input
            className={cn(`${CLASS_NAME}__stroke-opacity`)}
            fieldName="strokeOpacity"
            leftIcon={DropIcon}
            type="number"
            value={strokeOpacity}
            withScrubber
            onChange={handleChange}
          />
          <ColorPicker
            buttonClassName={cn(`${CLASS_NAME}__stroke-color`)}
            fieldName="strokeColor"
            onlyColor
            value={{ type: 'color', value: strokeColor }}
            onChange={handleChange}
          />
        </div>
      </BoxContainerWidgetSettings>
    );
  }
);

ShapeWidgetDropdown.displayName = 'ShapeWidgetDropdown';

import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Input } from '@components';
import { Select } from '@custom';
import { BoxContainerWidgetSettings, ColorPicker } from '..';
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
      <BoxContainerWidgetSettings className="box-question">
        <div className={cn(`${CLASS_NAME}__line`)}>FILL</div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <ColorPicker color={fillColor} fieldName="color" onChange={handleChange} />
          {withBorderRadius && (
            <Input
              className={cn(`${CLASS_NAME}__input`, 'box-textarea')}
              color="black"
              fieldName="fillBorderRadius"
              type="textarea"
              value={fillBorderRadius}
              onChange={handleChange}
            />
          )}
          <Select
            fieldName="fillOpacity"
            // iconName="opacity"
            options={opacities}
            selected={fillOpacity}
            onChange={handleChange}
          />
        </div>
        <div className={cn(`${CLASS_NAME}__line`)}>STROKE</div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <Input
            className={cn(`${CLASS_NAME}__input`, 'box-textarea')}
            color="black"
            fieldName="strokeThickness"
            type="textarea"
            value={strokeThickness}
            onChange={handleChange}
          />
          <Select
            fieldName="strokeOpacity"
            // iconName="opacity"
            options={opacities}
            selected={strokeOpacity}
            onChange={handleChange}
          />
          <ColorPicker color={strokeColor} fieldName="color" onChange={handleChange} />
        </div>
      </BoxContainerWidgetSettings>
    );
  }
);

ShapeWidgetDropdown.displayName = 'ShapeWidgetDropdown';

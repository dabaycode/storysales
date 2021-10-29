import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Input } from '@custom';
import { BorderRadiusIcon, SettingsBox, ColorPicker, DropIcon, ThicknessIcon } from '..';
import { ShapeWidgetParamsType } from './_types';

import './ShapeWidgetDropdown.scss';

const CLASS_NAME = 'ShapeWidgetDropdown';

type PropsType = {
  onChange: any;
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
      <SettingsBox>
        <SettingsBox.Group title="FILL">
          <SettingsBox.Field>
            <ColorPicker fieldName="fillColor" value={fillColor} onChange={handleChange} />
          </SettingsBox.Field>
          <SettingsBox.Field>
            {withBorderRadius && (
              <Input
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
          </SettingsBox.Field>
          <SettingsBox.Field>
            <Input
              fieldName="fillOpacity"
              leftIcon={DropIcon}
              type="number"
              value={fillOpacity}
              withScrubber
              onChange={handleChange}
            />
          </SettingsBox.Field>
        </SettingsBox.Group>
        <SettingsBox.Group title="STROKE">
          <SettingsBox.Field>
            <Input
              fieldName="strokeThickness"
              leftIcon={ThicknessIcon}
              max={100}
              type="number"
              value={strokeThickness}
              withScrubber
              onChange={handleChange}
            />
          </SettingsBox.Field>
          <SettingsBox.Field>
            <Input
              fieldName="strokeOpacity"
              leftIcon={DropIcon}
              type="number"
              value={strokeOpacity}
              withScrubber
              onChange={handleChange}
            />
          </SettingsBox.Field>
          <SettingsBox.Field>
            <ColorPicker fieldName="strokeColor" value={strokeColor} onChange={handleChange} />
          </SettingsBox.Field>
        </SettingsBox.Group>
      </SettingsBox>
    );
  }
);

ShapeWidgetDropdown.displayName = 'ShapeWidgetDropdown';

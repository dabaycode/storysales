import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Select, Button, Input } from '@custom';
import { SwitchButton } from '@components';
import { BoxContainerWidgetSettings } from '../../../_components/BoxContainerWidgetSettings';
import {
  CenterAlignIcon,
  ColorPicker,
  DropIcon,
  LeftAlignIcon,
  RightAlignIcon
} from '../../../_components';
import { TextWidgetParamsType } from '../../_types';

import './TextWidgetDropdown.scss';

const CLASS_NAME = 'TextWidgetDropdown';

type PropsType = {
  params: TextWidgetParamsType;
  fontSizes: any;
  fontFamilies: any;
  opacities: any;
  onChange: (params: any) => void;
};

export const TextWidgetDropdown = memo(
  ({
    params,
    params: { fontSize, fontFamily, align, color, withFill, opacity },
    fontFamilies,
    opacities,
    fontSizes,
    onChange
  }: PropsType) => {
    const handleChange = useCallback(
      ({ fieldName, value }) => onChange({ ...params, [fieldName]: value }),
      [params, onChange]
    );

    const handleClickAlign = useCallback(
      ({ event, name }) => {
        event.stopPropagation();
        onChange({ ...params, align: name });
      },
      [params, onChange]
    );

    const handleChangeFill = useCallback(() => {
      onChange({ ...params, withFill: !withFill });
    }, [params, withFill, onChange]);

    return (
      <BoxContainerWidgetSettings className={cn(CLASS_NAME)}>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <Select
            buttonClassName={cn(`${CLASS_NAME}__fontFamily`)}
            fieldName="fontFamily"
            options={fontFamilies}
            selected={fontFamily}
            withArrow
            onChange={handleChange}
          />
          <Select
            buttonClassName={cn(`${CLASS_NAME}__fontSize`)}
            fieldName="fontSize"
            options={fontSizes}
            selected={fontSize}
            withArrow
            onChange={handleChange}
          />
          <div className={cn(`${CLASS_NAME}__buttons`)}>
            <Button
              color={align === 'left' ? 'pink' : 'black'}
              leftIcon={LeftAlignIcon}
              name="left"
              onClick={handleClickAlign}
            />
            <Button
              color={align === 'center' ? 'pink' : 'black'}
              leftIcon={CenterAlignIcon}
              name="center"
              onClick={handleClickAlign}
            />
            <Button
              color={align === 'right' ? 'pink' : 'black'}
              leftIcon={RightAlignIcon}
              name="right"
              onClick={handleClickAlign}
            />
          </div>
        </div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <ColorPicker
            buttonClassName={cn(`${CLASS_NAME}__color`)}
            fieldName="color"
            onlyColor
            value={{ type: 'color', value: color }}
            onChange={handleChange}
          />
          <SwitchButton
            className={cn(`${CLASS_NAME}__fill`)}
            color="black"
            id="exampleCustomSwitch2"
            label="Fill"
            name="customSwitch"
            size="xs"
            value={withFill}
            onClick={handleChangeFill}
          />
          <Input
            className={cn(`${CLASS_NAME}__opacity`)}
            fieldName="opacity"
            icon={DropIcon}
            type="number"
            value={opacity}
            onChange={handleChange}
          />
        </div>
      </BoxContainerWidgetSettings>
    );
  }
);

TextWidgetDropdown.displayName = 'TextWidgetDropdown';

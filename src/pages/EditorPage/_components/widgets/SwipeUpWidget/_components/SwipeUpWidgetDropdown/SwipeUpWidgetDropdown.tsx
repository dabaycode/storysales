import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Button } from 'components/button';
import { Input } from 'components/input';
import { Select } from 'components';
import {
  BoxContainerWidgetSettings,
  BoxLineWidgetSettings,
  ColorPicker
} from '../../../_components';
import { SwipeUpWidgetParamsType } from '../../_types';
import { MaterialIconsPicker } from '../../../_components/MaterialIconsPicker';

const CLASS_NAME = 'SwipeUpWidgetDropdown';

type PropsType = {
  fontFamilies: any;
  fontSizes: any;
  params: SwipeUpWidgetParamsType;
  onChange: (params: SwipeUpWidgetParamsType) => void;
};

export const SwipeUpWidgetDropdown = memo(
  ({
    fontFamilies,
    fontSizes,
    params,
    params: { url, text, color, icon, fontFamily, fontSize },
    onChange
  }: PropsType) => {
    const handleChange = useCallback(
      ({ fieldName, value }) => onChange({ ...params, [fieldName]: value }),
      [params, onChange]
    );

    return (
      <BoxContainerWidgetSettings className={cn(CLASS_NAME)}>
        <BoxLineWidgetSettings>
          <Select
            fieldName="fontFamily"
            options={fontFamilies}
            selected={fontFamily}
            onChange={handleChange}
          />
          <Select
            fieldName="fontSize"
            options={fontSizes}
            selected={fontSize}
            onChange={handleChange}
          />
          <ColorPicker color={color} fieldName="color" onChange={handleChange} />
        </BoxLineWidgetSettings>
        <BoxLineWidgetSettings>
          <Input
            color="black"
            fieldName="text"
            text="Swipe up"
            value={text}
            onChange={handleChange}
          />
          <MaterialIconsPicker fieldName="icon" value={icon} onChange={handleChange} />
          {/* <Button color="black" iconName="swipe-up" onlyIcon text="menu" /> */}
        </BoxLineWidgetSettings>
        <BoxLineWidgetSettings>
          <Input
            color="black"
            fieldName="url"
            iconName="url"
            iconPosition="left"
            placeholder="Swipe up URL"
            value={url}
            onChange={handleChange}
          />
        </BoxLineWidgetSettings>
      </BoxContainerWidgetSettings>
    );
  }
);

SwipeUpWidgetDropdown.displayName = 'SwipeUpWidgetDropdown';

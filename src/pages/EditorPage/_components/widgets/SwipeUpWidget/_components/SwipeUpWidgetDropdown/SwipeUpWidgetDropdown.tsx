import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Select, Input } from '@custom';
import { BoxContainerWidgetSettings, ColorPicker, LinkIcon } from '../../../_components';
import { SwipeUpWidgetParamsType } from '../../_types';
import { MaterialIconsPicker } from '../../../_components/MaterialIconsPicker';

import './SwipeUpWidgetDropdown.scss';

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
        <div className={cn(`${CLASS_NAME}__line`)}>
          <Select
            buttonClassName={cn(`${CLASS_NAME}__font-family`)}
            fieldName="fontFamily"
            options={fontFamilies}
            selected={fontFamily}
            onChange={handleChange}
          />
          <Select
            buttonClassName={cn(`${CLASS_NAME}__font-size`)}
            fieldName="fontSize"
            options={fontSizes}
            selected={fontSize}
            onChange={handleChange}
          />
          <ColorPicker
            buttonClassName={cn(`${CLASS_NAME}__color`)}
            color={color}
            fieldName="color"
            onChange={handleChange}
          />
        </div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <Input
            className={cn(`${CLASS_NAME}__text`)}
            fieldName="text"
            value={text}
            onChange={handleChange}
          />
          <MaterialIconsPicker fieldName="icon" value={icon} onChange={handleChange} />
        </div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <Input
            className={cn(`${CLASS_NAME}__url`)}
            fieldName="url"
            leftIcon={LinkIcon}
            placeholder="Swipe up URL"
            value={url}
            onChange={handleChange}
          />
        </div>
      </BoxContainerWidgetSettings>
    );
  }
);

SwipeUpWidgetDropdown.displayName = 'SwipeUpWidgetDropdown';

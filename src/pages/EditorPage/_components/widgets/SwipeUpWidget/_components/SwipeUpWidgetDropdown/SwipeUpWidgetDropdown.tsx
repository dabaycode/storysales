import React, { memo } from 'react';
import cn from 'classnames';
import { Button } from 'components/button';
import { FontDropdown, FontSizeDropdown } from 'components/dropdowns';
import { Input } from 'components/input';
import { BoxContainerWidgetSettings, BoxLineWidgetSettings } from '../../../_components';
import { SwipeUpWidgetParamsType } from '../../_types';

const CLASS_NAME = 'SwipeUpWidgetDropdown';

type PropsType = {
  fontFamilies: any;
  fontSizes: any;
  params: SwipeUpWidgetParamsType;
  onChange: (params: SwipeUpWidgetParamsType) => void;
};

export const SwipeUpWidgetDropdown = memo(
  ({ fontFamilies, fontSizes, params, onChange }: PropsType) => (
    <BoxContainerWidgetSettings className={cn(CLASS_NAME)}>
      <BoxLineWidgetSettings>
        <FontDropdown />
        <FontSizeDropdown />
        <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
      </BoxLineWidgetSettings>
      <BoxLineWidgetSettings>
        <Input color="black" text="Swipe up" />
        <Button color="black" iconName="swipe-up" onlyIcon text="menu" />
      </BoxLineWidgetSettings>
      <BoxLineWidgetSettings>
        <Input color="black" iconName="url" iconPosition="left" placeholder="Swipe up URL" />
      </BoxLineWidgetSettings>
    </BoxContainerWidgetSettings>
  )
);

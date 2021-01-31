import React, { memo } from 'react';
// import cn from 'classnames';
import { Button } from 'components/button';
import { FontDropdown, FontSizeDropdown } from 'components/dropdowns';
import { Input } from 'components/input';
import { BoxContainerWidgetSettings } from '../_components/BoxContainerWidgetSettings';
import { BoxLineWidgetSettings } from '../_components';

export const SwipeUpWidget = memo(() => {
  console.log('SwipeUpWidget');

  return (
    <BoxContainerWidgetSettings>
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
  );
});

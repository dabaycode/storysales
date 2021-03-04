import React, { memo } from 'react';
// import cn from 'classnames';
import { Button } from '@components/button';
import { FontDropdown, FontSizeDropdown } from '@components/dropdowns';
import { Input } from '@components/input';
import { BoxLineWidgetSettings } from '@/pages/EditorPage/_components/widgets/_components';

// const CLASS_NAME = 'ClickMeWidgetTextSettings';

export const ClickMeWidgetTextSettings = memo(() => (
  // <div className={cn(CLASS_NAME)}>
  <>
    <BoxLineWidgetSettings>
      <FontDropdown />
      <FontSizeDropdown />
      <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
    </BoxLineWidgetSettings>
    <BoxLineWidgetSettings>
      <Input color="black" text="Click me" />
      <Button color="black" iconName="swipe-up" onlyIcon text="menu" />
    </BoxLineWidgetSettings>
    <BoxLineWidgetSettings>
      <Input color="black" iconName="url" iconPosition="left" placeholder="Swipe up URL" />
    </BoxLineWidgetSettings>
  </>
));

import React, { memo } from 'react';
import cn from 'classnames';
import { Button } from 'components/button';
import { FontDropdown, FontSizeDropdown } from 'components/dropdowns';
import { Input } from 'components/input';

// const CLASS_NAME = 'ClickMeWidgetTextSettings';

const boxLineClasses = cn('d-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start');

export const ClickMeWidgetTextSettings = memo(() => (
  // <div className={cn(CLASS_NAME)}>
  <>
    <div className={cn(boxLineClasses)}>
      <FontDropdown />
      <FontSizeDropdown />
      <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
    </div>
    <div className={cn(boxLineClasses)}>
      <Input color="black" text="Click me" />
      <Button color="black" iconName="swipe-up" onlyIcon text="menu" />
    </div>
    <div className={cn(boxLineClasses)}>
      <Input color="black" iconName="url" iconPosition="left" placeholder="Swipe up URL" />
    </div>
  </>
));

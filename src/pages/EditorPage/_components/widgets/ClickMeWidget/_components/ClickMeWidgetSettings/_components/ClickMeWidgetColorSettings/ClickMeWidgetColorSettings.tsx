import React, { memo } from 'react';
import cn from 'classnames';
import { Button, SwitchButton } from 'components/button';

// const CLASS_NAME = 'ClickMeWidgetColorSettings';

const boxLineClasses = cn('d-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start');

export const ClickMeWidgetColorSettings = memo(() => (
  // <div className={cn(CLASS_NAME)}>
  <>
    <div className={boxLineClasses}>
      <Button color="black" iconName="opacity" size="xs" text="0" uppercase />
      <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
    </div>
    <div className={boxLineClasses}>
      <SwitchButton
        color="black"
        id="exampleCustomSwitch2"
        label="Borders"
        name="customSwitch"
        size="xs"
      />
      <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
      <Button color="black" iconName="border-width" size="xs" text="1" uppercase />
    </div>
  </>
));

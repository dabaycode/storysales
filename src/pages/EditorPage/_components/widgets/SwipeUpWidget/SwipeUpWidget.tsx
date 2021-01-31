import React, { memo } from 'react';
import cn from 'classnames';
import { Button, SwitchButton } from 'components/button';
import { FontDropdown, FontSizeDropdown } from 'components/dropdowns';
import { BoxContainerWidgetSettings } from '../_components/BoxContainerWidgetSettings';

const boxLineClasses = cn('d-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start');

export const SwipeUpWidget = memo(() => {
  console.log('SwipeUpWidget');

  return (
    <BoxContainerWidgetSettings>
      <div className={boxLineClasses}>
        <FontDropdown />
        <FontSizeDropdown />
        <Button
          color="black"
          iconName="align-left"
          iconVariant="editor"
          onlyIcon
          size="xs"
          text="Align left"
        />
        <Button
          color="black"
          iconName="align-center"
          iconVariant="editor"
          onlyIcon
          size="xs"
          text="Align center"
        />
        <Button
          color="black"
          iconName="align-right"
          iconVariant="editor"
          onlyIcon
          size="xs"
          text="Align right"
        />
      </div>
      <div className={boxLineClasses}>
        <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
        <SwitchButton
          color="black"
          id="exampleCustomSwitch2"
          label="Fill"
          name="customSwitch"
          size="xs"
        />
        <Button color="black" iconName="opacity" size="xs" text="100%" />
      </div>
    </BoxContainerWidgetSettings>
  );
});

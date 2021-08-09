import React, { memo } from 'react';
import cn from 'classnames';
import { Button, SwitchButton } from '@components';
import { ClickMeWidgetSettingsProps } from '../../ClickMeWidgetSettings';

const CLASS_NAME = '';

export const ClickMeWidgetColorSettings = memo((props: ClickMeWidgetSettingsProps) => {
  const { params, onChange } = props;

  return (
    <>
      <div className={cn(`${CLASS_NAME}__line`)}>
        <Button color="black" iconName="opacity" size="xs" text="0" uppercase />
        <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
      </div>
      <div className={cn(`${CLASS_NAME}__line`)}>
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
  );
});

import React, { memo } from 'react';
import { Button, SwitchButton } from '@components/button';
import { BoxLineWidgetSettings } from '@/pages/EditorPage/_components/widgets/_components';

export const ClickMeWidgetColorSettings = memo(() => (
  <>
    <BoxLineWidgetSettings>
      <Button color="black" iconName="opacity" size="xs" text="0" uppercase />
      <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
    </BoxLineWidgetSettings>
    <BoxLineWidgetSettings>
      <SwitchButton
        color="black"
        id="exampleCustomSwitch2"
        label="Borders"
        name="customSwitch"
        size="xs"
      />
      <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
      <Button color="black" iconName="border-width" size="xs" text="1" uppercase />
    </BoxLineWidgetSettings>
  </>
));

import React, { memo } from 'react';
import cn from 'classnames';
import { Button, FontDropdown, FontSizeDropdown, Input } from '@components';
import { ClickMeWidgetSettingsProps } from '../../ClickMeWidgetSettings';

const CLASS_NAME = 'ClickMeWidgetTextSettings';

export const ClickMeWidgetTextSettings = memo((props: ClickMeWidgetSettingsProps) => {
  const { params, onChange } = props;

  return (
    <div className={cn(CLASS_NAME)}>
      <div className={cn(`${CLASS_NAME}__line`)}>
        <FontDropdown />
        <FontSizeDropdown />
        <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
      </div>
      <div className={cn(`${CLASS_NAME}__line`)}>
        <Input color="black" text="Click me" />
        <Button color="black" iconName="swipe-up" onlyIcon text="menu" />
      </div>
      <div className={cn(`${CLASS_NAME}__line`)}>
        <Input color="black" iconName="url" iconPosition="left" placeholder="Swipe up URL" />
      </div>
    </div>
  );
});

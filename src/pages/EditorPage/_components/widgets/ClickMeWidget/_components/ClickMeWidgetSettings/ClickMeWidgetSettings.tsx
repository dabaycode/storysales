import React, { useCallback, useMemo, useState } from 'react';
import classNames from 'classnames';
import { Input } from 'components/input';
import { Button, SwitchButton } from 'components/button';
import { ButtonGroup } from 'reactstrap';
import { FontDropdown, FontSizeDropdown } from 'components/dropdowns';
import { BoxContainerWidgetSettings } from '../_components';

const CLASS_NAME = 'ClickMeWidgetSettings';

const boxLineClasses = classNames(
  'd-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start'
);

const TextSettings = () => (
  <BoxContainerWidgetSettings>
    <div className={boxLineClasses}>
      <FontDropdown />
      <FontSizeDropdown />
      <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
    </div>
    <div className={boxLineClasses}>
      <Input color="black" text="Click me" />
      <Button color="black" iconName="swipe-up" onlyIcon text="menu" />
    </div>
    <div className={boxLineClasses}>
      <Input color="black" iconName="url" iconPosition="left" placeholder="Swipe up URL" />
    </div>
  </BoxContainerWidgetSettings>
);

const ColorSettings = () => (
  <BoxContainerWidgetSettings>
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
  </BoxContainerWidgetSettings>
);

const settingsVariants = {
  text: TextSettings,
  color: ColorSettings
};

export const ClickMeWidgetSettings = () => {
  const [activeVariant, setActiveVariant] = useState('text');

  const SettingsComponent = useMemo(() => settingsVariants[activeVariant], [activeVariant]);

  const handleSelectColorType = useCallback(() => setActiveVariant('color'), [setActiveVariant]);
  const handleChangeTextType = useCallback(() => setActiveVariant('text'), [setActiveVariant]);

  return (
    <div className={CLASS_NAME}>
      <div className={boxLineClasses}>
        <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-100">
          <Button
            className="rounded text-white"
            color={activeVariant === 'text' ? 'primary' : 'transparent'}
            onClick={handleChangeTextType}
            size="xs"
            text="Text Settings"
          />
          <Button
            className="rounded text-white"
            color={activeVariant === 'color' ? 'primary' : 'transparent'}
            onClick={handleSelectColorType}
            size="xs"
            text="Colors Button"
          />
        </ButtonGroup>
      </div>
      <SettingsComponent />
    </div>
  );
};

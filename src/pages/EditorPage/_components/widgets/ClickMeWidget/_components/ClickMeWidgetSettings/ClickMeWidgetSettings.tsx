import React, { memo, useCallback, useMemo, useState } from 'react';
import classNames from 'classnames';
import { Button } from 'components/button';
import { ButtonGroup } from 'reactstrap';
import { ClickMeWidgetTextSettings, ClickMeWidgetColorSettings } from './_components';
import { BoxContainerWidgetSettings } from '../../../_components';

const CLASS_NAME = 'ClickMeWidgetSettings';

const boxLineClasses = classNames(
  'd-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start'
);

const settingsVariants = {
  text: ClickMeWidgetTextSettings,
  color: ClickMeWidgetColorSettings
};

export const ClickMeWidgetSettings = memo(() => {
  const [activeVariant, setActiveVariant] = useState('text');

  const SettingsComponent = useMemo(() => settingsVariants[activeVariant], [activeVariant]);

  const handleSelectColorType = useCallback(() => setActiveVariant('color'), [setActiveVariant]);
  const handleChangeTextType = useCallback(() => setActiveVariant('text'), [setActiveVariant]);

  return (
    <div className={CLASS_NAME}>
      <BoxContainerWidgetSettings>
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
      </BoxContainerWidgetSettings>
    </div>
  );
});

import React, { memo, useCallback, useMemo, useState } from 'react';
import cn from 'classnames';
import { ButtonGroup } from 'reactstrap';
import { Button } from '@components';
import { BoxContainerWidgetSettings, BoxLineWidgetSettings } from '../../../_components';
import { ClickMeWidgetTextSettings, ClickMeWidgetColorSettings } from './_components';

const CLASS_NAME = 'ClickMeWidgetSettings';

const settingsVariants: any = {
  text: ClickMeWidgetTextSettings,
  color: ClickMeWidgetColorSettings
};

export const ClickMeWidgetSettings = memo(() => {
  const [activeVariant, setActiveVariant] = useState('text');

  const SettingsComponent = useMemo(() => settingsVariants[activeVariant], [activeVariant]);

  const handleSelectColorType = useCallback(() => setActiveVariant('color'), [setActiveVariant]);
  const handleChangeTextType = useCallback(() => setActiveVariant('text'), [setActiveVariant]);

  return (
    <div className={cn(CLASS_NAME)}>
      <BoxContainerWidgetSettings>
        <BoxLineWidgetSettings>
          <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-100">
            <Button
              className="rounded text-white"
              color={activeVariant === 'text' ? 'primary' : 'transparent'}
              size="xs"
              text="Text Settings"
              onClick={handleChangeTextType}
            />
            <Button
              className="rounded text-white"
              color={activeVariant === 'color' ? 'primary' : 'transparent'}
              size="xs"
              text="Colors Button"
              onClick={handleSelectColorType}
            />
          </ButtonGroup>
        </BoxLineWidgetSettings>
        <SettingsComponent />
      </BoxContainerWidgetSettings>
    </div>
  );
});

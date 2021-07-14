import React, { useCallback } from 'react';
import block from 'bem-cn';
import { Button, FontDropdown, FontSizeDropdown, Input, SwitchButton } from '@components';
import { BoxContainerWidgetSettings, ColorPicker } from '@pages';
import { Select } from '@custom';
import { ClickMeWidgetParamsType } from '../../_types';
import './ClickMeWidgetSettings.scss';
import { TEXT_OPTIONS } from '../../../../../constants';

const b = block('ClickMeWidgetSettings');

export interface ClickMeWidgetSettingsProps {
  params: ClickMeWidgetParamsType;
  onChange(params: ClickMeWidgetParamsType): void;
}

export const ClickMeWidgetSettings = React.memo((props: ClickMeWidgetSettingsProps) => {
  const { params, onChange } = props;

  const [tabIndex, setTabIndex] = React.useState(1);

  const handleChange = useCallback(
    ({ fieldName, value }) => onChange({ ...params, [fieldName]: value }),
    [params, onChange]
  );

  return (
    <BoxContainerWidgetSettings>
      <div className={b()}>
        <div className={b('tabs')}>
          <button className={b('tab', { active: tabIndex === 1 })} onClick={() => setTabIndex(1)}>
            Text Settings
          </button>
          <button className={b('tab', { active: tabIndex === 2 })} onClick={() => setTabIndex(2)}>
            Colors Button
          </button>
        </div>
        <div className={b('panels')}>
          <div className={b('panel', { active: tabIndex === 1 })}>
            <div className={b('line')}>
              <Select
                buttonClassName={b('fontFamily')}
                fieldName="fontFamily"
                options={TEXT_OPTIONS.fontFamilies}
                selected={params.fontFamily}
                withArrow
                onChange={handleChange}
              />
              <Select
                buttonClassName={b('fontSize')}
                fieldName="fontSize"
                options={TEXT_OPTIONS.fontSizes}
                selected={params.fontSize}
                withArrow
                onChange={handleChange}
              />
              <ColorPicker
                buttonClassName={b('color')}
                fieldName="color"
                onlyColor
                value={{ type: 'color', value: params.color }}
                onChange={handleChange}
              />
            </div>
            <div className={b('line')}>
              <Input color="black" text="Click me" />
              <Button color="black" iconName="swipe-up" onlyIcon text="menu" />
            </div>
            <div className={b('line')}>
              <Input color="black" iconName="url" iconPosition="left" placeholder="Swipe up URL" />
            </div>
          </div>
          <div className={b('panel', { active: tabIndex === 2 })}>
            <div className={b('line')}>
              <Button color="black" iconName="opacity" size="xs" text="0" uppercase />
              <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
            </div>
            <div className={b('line')}>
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
          </div>
        </div>
      </div>
    </BoxContainerWidgetSettings>
  );
});

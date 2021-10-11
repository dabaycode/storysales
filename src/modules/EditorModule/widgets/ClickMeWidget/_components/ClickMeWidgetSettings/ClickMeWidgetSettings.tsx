import React, { useCallback } from 'react';
import block from 'bem-cn';
import {
  BackgroundType,
  BorderRadiusIcon,
  BoxContainerWidgetSettings,
  ColorPicker,
  ColorPickerChangeParamsType,
  LinkIcon,
  MaterialIconsPicker,
  ThicknessIcon
} from '@modules';
import { SwitchButton } from '@components';
import { Select, Input } from '@custom';
import { ClickMeWidgetParamsType } from '../../_types';
import './ClickMeWidgetSettings.scss';
import { TEXT_OPTIONS } from '../../../../constants';

const b = block('ClickMeWidgetSettings');

export interface ClickMeWidgetSettingsProps {
  params: ClickMeWidgetParamsType;
  onChange(params: ClickMeWidgetParamsType): void;
}

export const ClickMeWidgetSettings = React.memo((props: ClickMeWidgetSettingsProps) => {
  const { params, onChange } = props;

  const [tabIndex, setTabIndex] = React.useState(1);

  const handleChange = useCallback(
    ({ fieldName, value }) => {
      onChange({ ...params, [fieldName]: value });
    },
    [params, onChange]
  );

  const handleChangeColor = useCallback(
    ({ fieldName, value }) => {
      onChange({ ...params, [fieldName]: value.value });
    },
    [params, onChange]
  );

  const handleChangeBackground = (background: ColorPickerChangeParamsType) => {
    onChange({ ...params, backgroundColor: background.value });
  };

  const handleChangeFont = useCallback(
    ({ fieldName, value }) => {
      onChange({ ...params, [fieldName]: value.label });
    },
    [params, onChange]
  );

  const handleChangeBorder = useCallback(() => {
    onChange({ ...params, hasBorder: !params.hasBorder });
  }, [params, onChange]);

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
                buttonClassName={b('fontFamily').toString()}
                fieldName="fontFamily"
                options={TEXT_OPTIONS.fontFamilies}
                selected={params.fontFamily}
                withArrow
                onChange={handleChangeFont}
              />
              <Select
                buttonClassName={b('fontSize').toString()}
                fieldName="fontSize"
                options={TEXT_OPTIONS.fontSizes}
                selected={params.fontSize}
                withArrow
                onChange={handleChangeFont}
              />
              <ColorPicker
                buttonClassName={b('color').toString()}
                fieldName="color"
                onlyColor
                value={{ type: 'color', value: params.color }}
                onChange={handleChangeColor}
              />
            </div>
            <div className={b('line')}>
              <Input
                className={b('text').toString()}
                fieldName="text"
                value={params.text}
                onChange={handleChange}
              />
              <MaterialIconsPicker fieldName="icon" value={params.icon} onChange={handleChange} />
            </div>
            <div className={b('line')}>
              <Input
                className={b('url').toString()}
                fieldName="url"
                leftIcon={LinkIcon}
                placeholder="Swipe up URL"
                value={params.url}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className={b('panel', { active: tabIndex === 2 })}>
            <div className={b('line')}>
              <Input
                className={b('borderRadius').toString()}
                fieldName="borderRadius"
                leftIcon={BorderRadiusIcon}
                type="number"
                value={params.borderRadius}
                onChange={handleChange}
              />
              <ColorPicker
                buttonClassName={b('color').toString()}
                fieldName="backgroundColor"
                value={params.backgroundColor}
                onChange={handleChangeBackground}
              />
            </div>
            <div className={b('line')}>
              <SwitchButton
                className={b('withBorder').toString()}
                color="black"
                id="withBorderSwitch"
                label="Borders"
                name="customSwitch"
                size="sm"
                value={params.hasBorder}
                onClick={handleChangeBorder}
              />
              <div className={b('border', { withBorder: params.hasBorder })}>
                <ColorPicker
                  buttonClassName={b('color').toString()}
                  fieldName="borderColor"
                  onlyColor
                  value={{ type: 'color', value: params.borderColor }}
                  onChange={handleChangeColor}
                />
                <Input
                  className={b('borderWidth').toString()}
                  fieldName="borderWidth"
                  leftIcon={ThicknessIcon}
                  type="number"
                  value={params.borderWidth}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BoxContainerWidgetSettings>
  );
});

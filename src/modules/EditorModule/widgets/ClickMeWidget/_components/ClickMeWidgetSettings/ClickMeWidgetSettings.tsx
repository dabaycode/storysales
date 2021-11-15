import React, { useCallback } from 'react';
import block from 'bem-cn';
import {
  BackgroundType,
  BorderRadiusIcon,
  SettingsBox,
  ColorPicker,
  ColorPickerChangeParamsType,
  LinkIcon,
  MaterialIconsPicker,
  ThicknessIcon
} from '@modules';
import { ControlGroup, SettingsInput } from '@features/stories/editorSettings/components';
import { TextSettings } from '@features/stories/editorSettings/settings/TextSettings';
import { SwitchButton, Input } from '@components';
import { Select, Input as OldInput } from '@custom';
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

  const handleChangeBackground = (background: ColorPickerChangeParamsType['value']) => {
    onChange({ ...params, backgroundColor: background });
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
    <>
      <SettingsBox.Group title="Button text">
        <Input
          className={b('text').toString()}
          fieldName="text"
          inputClassName={b('textInput').toString()}
          value={params.text}
          onChange={handleChange}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title="Text">
        {/* <TextSettings
          params={{
            text: params.text,
            fontSize: +params.fontSize,
            fontFamily: params.fontFamily,
            fontStyle: '',
            align: 'left',
            color: { type: 'color', value: params.color },
            withFill: false,
            opacity: 1
          }}
          onChange={handleChangeFont}
        /> */}
        <SettingsBox.Field>
          <ControlGroup sub>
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
          </ControlGroup>
        </SettingsBox.Field>
        <ColorPicker
          buttonClassName={b('color').toString()}
          fieldName="color"
          onlyColor
          value={{ type: 'color', value: params.color }}
          onChange={handleChangeColor}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title="Button color">
        <ColorPicker
          buttonClassName={b('color').toString()}
          fieldName="backgroundColor"
          value={params.backgroundColor}
          onChange={handleChangeBackground}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title="Border">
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
          <Input
            className={b('borderRadius').toString()}
            fieldName="borderRadius"
            leftIcon={BorderRadiusIcon}
            type="number"
            value={params.borderRadius}
            onChange={handleChange}
          />
        </div>
      </SettingsBox.Group>

      <SettingsBox.Group title="Icon">
        <MaterialIconsPicker fieldName="icon" value={params.icon} onChange={handleChange} />
      </SettingsBox.Group>

      <SettingsBox.Group title="Link">
        <Input
          className={b('__textInput').toString()}
          fieldName="url"
          inputClassName={b('textInput').toString()}
          leftIcon={LinkIcon}
          placeholder="Swipe up URL"
          value={params.url}
          onChange={handleChange}
        />
      </SettingsBox.Group>
    </>
  );
});

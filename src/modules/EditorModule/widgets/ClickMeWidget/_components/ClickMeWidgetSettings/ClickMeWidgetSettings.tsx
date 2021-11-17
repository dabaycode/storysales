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
  ThicknessIcon,
  DropIcon,
  FontSizeIcon
} from '@modules';
import {
  ControlGroup,
  SettingsInputText,
  SettingsSelect,
  SettingsInput
} from '@features/stories/editorSettings/components';
import { FONT_FAMILIES, FONT_STYLES } from '@features/stories/editorSettings/constants';
import { SwitchControl, Input } from '@components';
import { ClickMeWidgetParamsType } from '../../_types';
import './ClickMeWidgetSettings.scss';

const b = block('ClickMeWidgetSettings');

export interface ClickMeWidgetSettingsProps {
  params: ClickMeWidgetParamsType;
  onChange(params: ClickMeWidgetParamsType): void;
}

export const ClickMeWidgetSettings = React.memo((props: ClickMeWidgetSettingsProps) => {
  const { params, onChange } = props;

  const [tabIndex, setTabIndex] = React.useState(1);

  // const handleChange = useCallback(
  //   ({ fieldName, value }) => {
  //     onChange({ ...params, [fieldName]: value });
  //   },
  //   [params, onChange]
  // );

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

  const handleChangeIcon = useCallback(() => {
    onChange({ ...params, hasIcon: !params.hasIcon });
  }, [params, onChange]);

  const handleChangeBorder = useCallback(() => {
    onChange({ ...params, hasBorder: !params.hasBorder });
  }, [params, onChange]);

  const handleChange = (field: string) => (value: any) => {
    onChange({
      ...params,
      [field]: value
    });
  };

  return (
    <>
      <SettingsBox.Group title="Button text">
        <SettingsInputText
          name="text"
          value={params.text}
          onChange={(fieldName, value) => handleChange(fieldName)(value)}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title="Text">
        <SettingsBox.Field>
          <SettingsSelect
            options={FONT_FAMILIES}
            value={params.fontFamily}
            onChange={handleChange('fontFamily')}
          />
        </SettingsBox.Field>
        <SettingsBox.Field>
          <ControlGroup sub>
            <SettingsSelect
              options={FONT_STYLES}
              value={params.fontStyle}
              onChange={handleChange('fontStyle')}
            />
            <SettingsInput
              icon={<FontSizeIcon />}
              type="number"
              value={params.fontSize}
              onChange={handleChange('fontSize')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker
              value={{ type: 'color', value: params.color }}
              onChange={handleChange('color')}
            />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={params.opacity}
              onChange={handleChange('opacity')}
            />
          </ControlGroup>
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.Group title="Button color">
        <ColorPicker
          buttonClassName={b('color').toString()}
          fieldName="backgroundColor"
          value={params.backgroundColor}
          onChange={handleChangeBackground}
        />
      </SettingsBox.Group>

      <SettingsBox.SwitchableGroup
        isChecked={params.hasBorder}
        title="Border"
        onToggle={handleChangeBorder}
      >
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker
              value={{ type: 'color', value: params.borderColor }}
              onChange={handleChange('borderColor')}
            />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={params.borderOpacity}
              onChange={handleChange('borderOpacity')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <SettingsInput
            icon={<ThicknessIcon />}
            postfix="px"
            type="number"
            value={params.borderWidth}
            onChange={handleChange('borderThickness')}
          />
        </SettingsBox.Field>
      </SettingsBox.SwitchableGroup>

      <SettingsBox.SwitchableGroup
        isChecked={params.hasIcon}
        title="Icon"
        onToggle={handleChangeIcon}
      >
        <MaterialIconsPicker fieldName="icon" value={params.icon} onChange={handleChange('icon')} />
      </SettingsBox.SwitchableGroup>

      <SettingsBox.Group title="Link">
        <SettingsInputText
          icon="url"
          name="url"
          placeholder="Swipe up URL"
          value={params.url}
          onChange={(fieldName, value) => handleChange(fieldName)(value)}
        />
      </SettingsBox.Group>
    </>
  );
});

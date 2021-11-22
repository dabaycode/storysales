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
import { WidgetPositionType } from '@features';
import { FONT_FAMILIES, FONT_STYLES } from '@features/stories/editorSettings/constants';
import { Icon } from '@components';
import { ClickMeWidgetParamsType } from '../../_types';
import './ClickMeWidgetSettings.scss';

const b = block('ClickMeWidgetSettings');

export interface ClickMeWidgetSettingsProps {
  params: ClickMeWidgetParamsType;
  position: WidgetPositionType;
  onChangePosition(params: WidgetPositionType): void;
  onChange(params: ClickMeWidgetParamsType): void;
}

export const ClickMeWidgetSettings = React.memo((props: ClickMeWidgetSettingsProps) => {
  const { params, position, onChange, onChangePosition } = props;

  const handleChangeBackground = (background: ColorPickerChangeParamsType['value']) => {
    onChange({ ...params, backgroundColor: background });
  };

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

  const handleChangePosition = (field: string) => (value: any) => {
    onChangePosition({
      ...position,
      [field]: value
    });
  };

  return (
    <>
      <SettingsBox.Group title="Position">
        <SettingsBox.Field>
          <ControlGroup>
            <SettingsInput
              postfix="px"
              prefix="X"
              type="number"
              value={Math.round(position.x)}
              onChange={handleChangePosition('x')}
            />
            <SettingsInput
              postfix="px"
              prefix="Y"
              type="number"
              value={Math.round(position.y)}
              onChange={handleChangePosition('y')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <ControlGroup lock>
            <SettingsInput
              postfix="px"
              prefix="W"
              type="number"
              value={position.width}
              onChange={handleChangePosition('width')}
            />
            <SettingsInput
              disabled
              postfix="px"
              prefix="H"
              type="number"
              value={position.height}
              onChange={handleChangePosition('height')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field separate>
          <SettingsInput
            icon={<Icon name="angle" />}
            type="text"
            value={position.rotate ? Math.round(position.rotate) : 0}
            valuePostfix="°"
            onChange={handleChangePosition('rotate')}
          />
          <SettingsInput
            icon={<Icon name="border-radius" />}
            postfix="px"
            type="number"
            value={params.borderRadius}
            onChange={handleChange('borderRadius')}
          />
        </SettingsBox.Field>
      </SettingsBox.Group>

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
        <ColorPicker value={params.backgroundColor} onChange={handleChangeBackground} />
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
        <MaterialIconsPicker value={params.icon} onChange={handleChange('icon')} />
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

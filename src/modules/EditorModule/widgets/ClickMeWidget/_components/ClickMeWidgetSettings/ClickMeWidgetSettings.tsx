import React, { useCallback, useMemo } from 'react';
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
import { WidgetPositionType, WidgetPositionLimitsType } from '@features';
import { FONT_FAMILIES, FONT_STYLES } from '@features/stories/editorSettings/constants';
import { getChangedOpacityColor, getOpacityFromColor } from '@modules/EditorModule/utils';
import { Icon } from '@components';
import { useElementSize } from '@hooks';
import { ClickMeWidgetParamsType } from '../../_types';
import './ClickMeWidgetSettings.scss';

export interface ClickMeWidgetSettingsProps {
  id: string;
  positionLimits: WidgetPositionLimitsType;
  params: ClickMeWidgetParamsType;
  position: WidgetPositionType;
  onChangePosition(params: WidgetPositionType): void;
  onChange(params: ClickMeWidgetParamsType): void;
}

export const ClickMeWidgetSettings = React.memo((props: ClickMeWidgetSettingsProps) => {
  const { id, params, position, positionLimits, onChange, onChangePosition } = props;

  const elementSize = useElementSize(id, position);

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

  const handleChangeOpacity = (fieldName: 'backgroundColor' | 'color' | 'borderColor') => (
    value: number
  ) => {
    if (params[fieldName].type === 'color') {
      handleChange(fieldName)({
        type: 'color',
        value: getChangedOpacityColor(params[fieldName].value as string, value)
      });
    }
  };

  const backgroundOpacity = useMemo(() => {
    if (params.backgroundColor.type === 'color') {
      return getOpacityFromColor(params.backgroundColor.value);
    }

    return 100;
  }, [params.backgroundColor]);

  const colorOpacity = useMemo(() => {
    if (params.color.type === 'color') {
      return getOpacityFromColor(params.color.value);
    }

    return 100;
  }, [params.color]);

  const borderOpacity = useMemo(() => {
    if (params.borderColor.type === 'color') {
      return getOpacityFromColor(params.borderColor.value);
    }

    return 100;
  }, [params.borderColor]);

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
              max={positionLimits.maxWidth}
              min={positionLimits.minWidth}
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
              value={elementSize.height}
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
              value={params.fontParams}
              onChange={handleChange('fontParams')}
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
            <ColorPicker value={params.color} withoutImage onChange={handleChange('color')} />
            <SettingsInput
              icon={<DropIcon />}
              max={100}
              type="number"
              value={colorOpacity}
              onChange={handleChangeOpacity('color')}
            />
          </ControlGroup>
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.Group title="Button color">
        <ControlGroup sub>
          <ColorPicker value={params.backgroundColor} onChange={handleChange('backgroundColor')} />
          <SettingsInput
            icon={<DropIcon />}
            max={100}
            type="number"
            value={backgroundOpacity}
            onChange={handleChangeOpacity('backgroundColor')}
          />
        </ControlGroup>
      </SettingsBox.Group>

      <SettingsBox.SwitchableGroup
        isChecked={params.hasBorder}
        title="Border"
        onToggle={handleChangeBorder}
      >
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker value={params.borderColor} onChange={handleChange('borderColor')} />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={borderOpacity}
              onChange={handleChangeOpacity('borderColor')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <SettingsInput
            icon={<ThicknessIcon />}
            postfix="px"
            type="number"
            value={params.borderWidth}
            onChange={handleChange('borderWidth')}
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

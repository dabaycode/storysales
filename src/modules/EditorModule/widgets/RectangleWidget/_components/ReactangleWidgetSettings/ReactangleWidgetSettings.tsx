import React, { useMemo } from 'react';
import { ShapeWidgetParamsType, SettingsBox, ColorPicker, DropIcon, ThicknessIcon } from '@modules';
import { WidgetPositionType } from '@features';
import {
  ControlGroup,
  SettingsInput,
  SettingsSlider
} from '@features/stories/editorSettings/components';
import { getChangedOpacityColor, getOpacityFromColor } from '@modules/EditorModule/utils';
import { Icon } from '@components';

type Props = {
  onChange(params: ShapeWidgetParamsType): void;
  onChangePosition(params: WidgetPositionType): void;
  position: WidgetPositionType;
  params: ShapeWidgetParamsType;
};

export const ReactangleWidgetSettings: React.FC<Props> = (props) => {
  const { params, position, onChange, onChangePosition } = props;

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

  const handleChangeBorder = () => {
    onChange({
      ...params,
      hasBorder: !params.hasBorder
    });
  };

  const handleChangeOpacity = (fieldName: 'fillColor' | 'strokeColor') => (value: number) => {
    if (params[fieldName].type === 'color') {
      handleChange(fieldName)({
        type: 'color',
        value: getChangedOpacityColor(params[fieldName].value as string, value)
      });
    }
  };

  const fillOpacity = useMemo(() => {
    if (params.fillColor.type === 'color') {
      return getOpacityFromColor(params.fillColor.value);
    }

    return 100;
  }, [params.fillColor]);

  const strokeOpacity = useMemo(() => {
    if (params.strokeColor.type === 'color') {
      return getOpacityFromColor(params.strokeColor.value);
    }

    return 100;
  }, [params.strokeColor]);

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
          <ControlGroup unlock>
            <SettingsInput
              postfix="px"
              prefix="W"
              type="number"
              value={position.width}
              onChange={handleChangePosition('width')}
            />
            <SettingsInput
              postfix="px"
              prefix="H"
              type="number"
              value={position.height}
              onChange={handleChangePosition('height')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <SettingsSlider
            title="Opacity"
            value={params.widgetOpacity}
            onChange={handleChange('widgetOpacity')}
          />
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
            value={params.fillBorderRadius}
            onChange={handleChange('fillBorderRadius')}
          />
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.Group title="FILL">
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker value={params.fillColor} onChange={handleChange('fillColor')} />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={fillOpacity}
              onChange={handleChangeOpacity('fillColor')}
            />
          </ControlGroup>
        </SettingsBox.Field>
      </SettingsBox.Group>
      <SettingsBox.SwitchableGroup
        isChecked={params.hasBorder}
        title="border"
        onToggle={handleChangeBorder}
      >
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker
              onlyColor
              value={params.strokeColor}
              onChange={handleChange('strokeColor')}
            />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={strokeOpacity}
              onChange={handleChangeOpacity('strokeColor')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <SettingsInput
            icon={<ThicknessIcon />}
            postfix="px"
            type="number"
            value={params.strokeThickness}
            onChange={handleChange('strokeThickness')}
          />
        </SettingsBox.Field>
      </SettingsBox.SwitchableGroup>
    </>
  );
};

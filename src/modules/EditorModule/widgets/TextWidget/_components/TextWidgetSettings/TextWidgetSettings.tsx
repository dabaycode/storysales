import React, { useCallback } from 'react';
import { SettingsBox, ColorPicker, DropIcon, FontSizeIcon } from '@modules';
import { TextWidgetParamsType } from '@modules/EditorModule/widgets/TextWidget/_types';
import { WidgetPositionType } from '@features';
import {
  ControlGroup,
  SettingsInput,
  SettingsSelect,
  SettingsTextarea,
  SettingsSlider,
  SettingsTextAlign
} from '@features/stories/editorSettings/components';
import { FONT_FAMILIES, FONT_STYLES } from '@features/stories/editorSettings/constants';
import { Icon } from '@components';

type Props = {
  onChange(params: TextWidgetParamsType): void;
  onChangePosition(params: WidgetPositionType): void;
  position: WidgetPositionType;
  params: TextWidgetParamsType;
};

export const TextWidgetSettings: React.FC<Props> = (props) => {
  const { params, position, onChangePosition, onChange } = props;

  const handleChange = (field: string) => (value: any) => {
    onChange({
      ...params,
      [field]: value
    });
  };

  const handleChangeFill = useCallback(() => {
    onChange({ ...params, withFill: !params.withFill });
  }, [params, onChange]);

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
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.Group title="Title">
        <SettingsBox.Field>
          <SettingsTextarea value={params.text} onChange={handleChange('text')} />
        </SettingsBox.Field>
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
            <ColorPicker value={params.color} onChange={handleChange('color')} />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={params.opacity}
              onChange={handleChange('opacity')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <SettingsTextAlign value={params.align} onChange={handleChange('align')} />
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.SwitchableGroup
        isChecked={params.withFill}
        title="Fill background"
        onToggle={handleChangeFill}
      >
        <ControlGroup sub>
          <ColorPicker value={params.backgroundColor} onChange={handleChange('backgroundColor')} />
          <SettingsInput
            icon={<DropIcon />}
            type="number"
            value={params.backgroundOpacity}
            onChange={handleChange('backgroundOpacity')}
          />
        </ControlGroup>
      </SettingsBox.SwitchableGroup>
    </>
  );
};

import React from 'react';
import { ShapeWidgetParamsType, SettingsBox, ColorPicker, DropIcon, ThicknessIcon } from '@modules';
import { ControlGroup } from '../components/ControlGroup/ControlGroup';
import { SettingsInput } from '../components/SettingsInput/SettingsInput';

type Props = {
  onChange(params: ShapeWidgetParamsType): void;
  params: ShapeWidgetParamsType;
};

export const ShapeSettings: React.FC<Props> = (props) => {
  const { params, onChange } = props;

  const handleChange = (field: string) => (value: any) => {
    onChange({
      ...params,
      [field]: value
    });
  };

  return (
    <SettingsBox>
      <SettingsBox.Group title="FILL">
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker value={params.fillColor} onChange={handleChange('fillColor')} />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={params.fillOpacity}
              onChange={handleChange('fillOpacity')}
            />
          </ControlGroup>
        </SettingsBox.Field>
      </SettingsBox.Group>
      <SettingsBox.CollapsibleGroup title="border" onToggle={() => {}}>
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker value={params.strokeColor} onChange={handleChange('strokeColor')} />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={params.strokeOpacity}
              onChange={handleChange('strokeOpacity')}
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
      </SettingsBox.CollapsibleGroup>
    </SettingsBox>
  );
};

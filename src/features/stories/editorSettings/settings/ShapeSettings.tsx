import React from 'react';
import { ShapeWidgetParamsType, SettingsBox, ColorPicker, DropIcon } from '@modules';
import { ControlGroup } from '../components/ControlGroup/ControlGroup';
import { SettingsInput } from '../components/SettingsInput/SettingsInput';

type Props = {
  onChange(params: ShapeWidgetParamsType): void;
  params: ShapeWidgetParamsType;
};

export const ShapeSettings: React.FC<Props> = (props) => {
  const { params, onChange } = props;

  const handleChangeColor = ({ fieldName, value }: any) => {
    onChange({
      ...params,
      [fieldName]: value
    });
  };

  const handleChange = (field: string) => (value: string | number) => {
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
            <ColorPicker
              fieldName="fillColor"
              value={params.fillColor}
              onChange={handleChangeColor}
            />
            <SettingsInput
              icon={<DropIcon />}
              type="number"
              value={params.fillOpacity}
              onChange={handleChange('fillOpacity')}
            />
          </ControlGroup>
        </SettingsBox.Field>
      </SettingsBox.Group>
    </SettingsBox>
  );
};

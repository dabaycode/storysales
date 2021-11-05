import React from 'react';
import { SettingsBox, ColorPicker, DropIcon } from '@modules';
import { TextWidgetParamsType } from '@modules/EditorModule/widgets/TextWidget/_types';
import { ControlGroup } from '../components/ControlGroup/ControlGroup';
import { SettingsInput } from '../components/SettingsInput/SettingsInput';
import { SettingsSelect } from '../components/SettingsSelect/SettingsSelect';
import { SettingsTextarea } from '../components/SettingsTextarea/SettingsTextarea';
import { FONT_FAMILIES, FONT_STYLES } from '../constants';

type Props = {
  onChange(params: TextWidgetParamsType): void;
  params: TextWidgetParamsType;
};

export const TextSettings: React.FC<Props> = (props) => {
  const { params, onChange } = props;

  const handleChange = (field: string) => (value: any) => {
    onChange({
      ...params,
      [field]: value
    });
  };

  return (
    <SettingsBox>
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
              icon={<DropIcon />}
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
      </SettingsBox.Group>
    </SettingsBox>
  );
};

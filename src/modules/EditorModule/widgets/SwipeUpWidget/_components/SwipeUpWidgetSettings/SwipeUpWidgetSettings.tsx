import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import {
  BackgroundType,
  BorderRadiusIcon,
  ColorPicker,
  ThicknessIcon,
  SettingsBox,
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
import { SwipeUpWidgetParamsType } from '../../_types';
import { MaterialIconsPicker } from '../../../_components/MaterialIconsPicker';

type PropsType = {
  params: SwipeUpWidgetParamsType;
  onChange: (params: SwipeUpWidgetParamsType) => void;
};

export const SwipeUpWidgetSettings = memo(({ params, onChange }: PropsType) => {
  const handleChange = (field: string) => (value: any) => {
    if (field === 'color') {
      onChange({
        ...params,
        [field]: value.value
      });
    } else {
      onChange({
        ...params,
        [field]: value
      });
    }
  };

  return (
    <>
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

      <SettingsBox.Group title="Icon">
        <MaterialIconsPicker value={params.icon} onChange={handleChange('icon')} />
      </SettingsBox.Group>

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

SwipeUpWidgetSettings.displayName = 'SwipeUpWidgetDropdown';

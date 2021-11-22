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
import { WidgetPositionType } from '@features';
import { FONT_FAMILIES, FONT_STYLES } from '@features/stories/editorSettings/constants';
import { Icon } from '@components';
import { SwipeUpWidgetParamsType } from '../../_types';
import { MaterialIconsPicker } from '../../../_components/MaterialIconsPicker';

type PropsType = {
  params: SwipeUpWidgetParamsType;
  position: WidgetPositionType;
  onChangePosition(params: WidgetPositionType): void;
  onChange: (params: SwipeUpWidgetParamsType) => void;
};

export const SwipeUpWidgetSettings = memo(
  ({ params, position, onChangePosition, onChange }: PropsType) => {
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
                disabled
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
  }
);

SwipeUpWidgetSettings.displayName = 'SwipeUpWidgetDropdown';

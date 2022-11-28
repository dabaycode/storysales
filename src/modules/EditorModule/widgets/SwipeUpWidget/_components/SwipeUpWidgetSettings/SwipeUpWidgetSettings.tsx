import React, { memo, useEffect, useMemo } from 'react';
import { ColorPicker, SettingsBox, DropIcon, FontSizeIcon } from '@modules';
import {
  ControlGroup,
  SettingsInputText,
  SettingsSelect,
  SettingsInput,
  SettingAlignOnChangeType,
  SettingsAlign
} from '@features/stories/editorSettings/components';
import {
  WidgetPositionType,
  WidgetPositionLimitsType,
  getAlignHorizontalPosition,
  getAlignVerticalPosition,
  STORY_POSITION
} from '@features';
import {
  FONT_FAMILIES,
  FONT_STYLES,
  FONT_SIZE_LIMITS
} from '@features/stories/editorSettings/constants';
import { getChangedOpacityColor, getOpacityFromColor } from '@modules/EditorModule/utils';
import { SettingsFontSelector } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { useTranslation } from 'react-i18next';
import { Icon, IconResize } from '@components';
import { useElementSize } from '@hooks';
import { SwipeUpWidgetParamsType } from '../../_types';
import { MaterialIconsPicker } from '../../../_components/MaterialIconsPicker';

type PropsType = {
  id: string;
  params: SwipeUpWidgetParamsType;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  onChangePosition(params: WidgetPositionType): void;
  onChange: (params: SwipeUpWidgetParamsType) => void;
};

export const SwipeUpWidgetSettings = memo(
  ({ id, params, position, positionLimits, onChangePosition, onChange }: PropsType) => {
    const elementSize = useElementSize(id, position);

    const { t } = useTranslation();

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

    const handleChangeOpacity = (fieldName: 'color') => (value: number) => {
      if (params[fieldName].type === 'color') {
        handleChange(fieldName)({
          type: 'color',
          value: getChangedOpacityColor(params[fieldName].value as string, value)
        });
      }
    };

    const colorOpacity = useMemo(() => {
      if (params.color.type === 'color') {
        return getOpacityFromColor(params.color.value);
      }

      return 100;
    }, [params.color]);

    useEffect(() => {
      onChangePosition({
        ...position,
        realWidth: +position.width,
        realHeight: elementSize.height
      });
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [elementSize]);

    const handleAlignChange = (alignParams: SettingAlignOnChangeType) => {
      if (alignParams.horizontal) {
        onChangePosition(
          getAlignHorizontalPosition(alignParams.horizontal, position, STORY_POSITION)
        );
      } else if (alignParams.vertical) {
        onChangePosition(getAlignVerticalPosition(alignParams.vertical, position, STORY_POSITION));
      }
    };

    return (
      <>
        <SettingsBox.Group>
          <SettingsBox.Field>
            <SettingsAlign onChange={handleAlignChange} />
          </SettingsBox.Field>
        </SettingsBox.Group>
        <SettingsBox.Group title={t('editor.position')}>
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
            <ControlGroup isLocked>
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
          </SettingsBox.Field>
        </SettingsBox.Group>
        <SettingsBox.Group title={t('editor.text')}>
          <SettingsBox.Field>
            <SettingsFontSelector value={params.fontFamily} onChange={handleChange('fontFamily')} />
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
                max={FONT_SIZE_LIMITS.max}
                min={FONT_SIZE_LIMITS.min}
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

        <SettingsBox.Group title={t('editor.icon')}>
          <ControlGroup>
            <MaterialIconsPicker type="group" value={params.icon} onChange={handleChange('icon')} />
            <SettingsInput
              grow
              icon={<IconResize />}
              max={200}
              min={10}
              postfix="px"
              type="number"
              value={params.iconSize}
              onChange={handleChange('iconSize')}
            />
          </ControlGroup>
        </SettingsBox.Group>

        <SettingsBox.Group title={t('editor.link')}>
          <SettingsInputText
            icon="url"
            name="url"
            placeholder={t('editor.swipeUpPlaceholder')}
            value={params.url}
            onChange={(fieldName, value) => handleChange(fieldName)(value)}
          />
        </SettingsBox.Group>
      </>
    );
  }
);

SwipeUpWidgetSettings.displayName = 'SwipeUpWidgetDropdown';

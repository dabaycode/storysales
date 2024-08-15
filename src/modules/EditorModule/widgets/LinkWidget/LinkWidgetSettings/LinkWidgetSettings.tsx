import React, { useMemo } from 'react';
import { SettingsBox, ColorPicker, DropIcon, FontSizeIcon } from '@modules';
import {
  ControlGroup,
  SettingsInputText,
  SettingsSelect,
  SettingsInput,
  SettingAlignOnChangeType,
  SettingsAlign,
  MIN_ANGLE_VALUE,
  MAX_ANGLE_VALUE
} from '@features/stories/editorSettings/components';
import { FONT_STYLES, FONT_SIZE_LIMITS } from '@features/stories/editorSettings/constants';
import { getChangedOpacityColor, getOpacityFromColor } from '@modules/EditorModule/utils';
import { SettingsFontSelector } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { useTranslation } from 'react-i18next';
import {
  BackgroundColorType,
  LinkWidgetParamsType,
  WidgetPositionLimitsType,
  WidgetPositionType
} from '@storysdk/react';
import { Icon } from '@components';

export interface LinkWidgetSettingsProps {
  keepRatio: boolean;
  params: LinkWidgetParamsType;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  onChangePosition(params: WidgetPositionType, stopSaveImage?: boolean): void;
  onChange(params: LinkWidgetParamsType, stopSaveImage?: boolean, syncToLocales?: boolean): void;
  onChangeAlign(alignParams: SettingAlignOnChangeType): void;
}

export const LinkWidgetSettings = React.memo((props: LinkWidgetSettingsProps) => {
  const { params, position, positionLimits, onChange, onChangePosition, onChangeAlign } = props;

  const { t } = useTranslation();

  const handleChange = (field: string) => (value: any) => {
    const newParams = {
      ...params,
      [field]: value
    };

    onChange(newParams);
  };

  const handleChangePosition = (field: string) => (value: any) => {
    if (positionLimits.keepRatio && positionLimits.ratioIndex) {
      if (field === 'width') {
        onChangePosition({
          ...position,
          width: value,
          height: Math.round(value / positionLimits.ratioIndex),
          realWidth: value,
          realHeight: Math.round(value / positionLimits.ratioIndex)
        });
      } else if (field === 'height') {
        onChangePosition({
          ...position,
          width: Math.round(value * positionLimits.ratioIndex),
          height: value,
          realHeight: value,
          realWidth: Math.round(value * positionLimits.ratioIndex)
        });
      }
    } else {
      onChangePosition({
        ...position,
        [field]: value
      });
    }
  };

  const handleChangeOpacity = (fieldName: 'backgroundColor' | 'color') => (value: number) => {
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

  return (
    <>
      <SettingsBox.Group>
        <SettingsBox.Field>
          <SettingsAlign onChange={onChangeAlign} />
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
          <ControlGroup
            isLocked={position.isHeightLocked}
            onLockChange={handleChangePosition('isHeightLocked')}
          >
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
              disabled={position.isHeightLocked}
              min={positionLimits.minHeight}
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
            max={MAX_ANGLE_VALUE}
            min={MIN_ANGLE_VALUE}
            postfix="°"
            type="number"
            value={position.rotate ? Math.round(position.rotate) : 0}
            onChange={handleChangePosition('rotate')}
          />
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.color')}>
        <ControlGroup sub>
          <ColorPicker
            availableTypes={[BackgroundColorType.COLOR, BackgroundColorType.GRADIENT]}
            value={params.backgroundColor}
            onChange={handleChange('backgroundColor')}
          />
          <SettingsInput
            icon={<DropIcon />}
            max={100}
            type="number"
            value={backgroundOpacity}
            onChange={handleChangeOpacity('backgroundColor')}
          />
        </ControlGroup>
      </SettingsBox.Group>
      <SettingsBox.Group title={t('editor.link')}>
        <SettingsInputText
          icon="url"
          name="url"
          placeholder={t('editor.link')}
          value={params.url ?? ''}
          onChange={(fieldName, value) => handleChange(fieldName)(value)}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.title')}>
        <SettingsInputText
          name="text"
          value={params.text}
          onChange={(fieldName, value) => handleChange(fieldName)(value)}
        />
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
            <ColorPicker
              availableTypes={[BackgroundColorType.COLOR, BackgroundColorType.GRADIENT]}
              value={params.color}
              onChange={handleChange('color')}
            />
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
    </>
  );
});

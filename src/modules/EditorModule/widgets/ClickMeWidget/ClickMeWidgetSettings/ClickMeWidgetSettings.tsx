import React, { useCallback, useMemo } from 'react';
import {
  SettingsBox,
  ColorPicker,
  MaterialIconsPicker,
  ThicknessIcon,
  DropIcon,
  FontSizeIcon,
  LinkAndActionSelect
} from '@modules';
import {
  ControlGroup,
  SettingsInputText,
  SettingsSelect,
  SettingsInput,
  SettingAlignOnChangeType,
  SettingsAlign
} from '@features/stories/editorSettings/components';
import { FONT_STYLES, FONT_SIZE_LIMITS } from '@features/stories/editorSettings/constants';
import { getChangedOpacityColor, getOpacityFromColor } from '@modules/EditorModule/utils';
import { SettingsFontSelector } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { useTranslation } from 'react-i18next';
import {
  BackgroundColorType,
  ClickMeWidgetParamsType,
  WidgetPositionLimitsType,
  WidgetPositionType
} from '@storysdk/react';
import { REDUCE_INDEX, getScalableValue } from '@features';
import { Icon, IconResize } from '@components';

export interface ClickMeWidgetSettingsProps {
  id: string;
  keepRatio: boolean;
  params: ClickMeWidgetParamsType;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  onChangePosition(params: WidgetPositionType, stopSaveImage?: boolean): void;
  onChange(params: ClickMeWidgetParamsType, stopSaveImage?: boolean): void;
  onChangeKeepRatio(isKeeping: boolean): void;
  onChangeAlign(alignParams: SettingAlignOnChangeType): void;
}

export const ClickMeWidgetSettings = React.memo((props: ClickMeWidgetSettingsProps) => {
  const {
    params,
    position,
    keepRatio,
    positionLimits,
    onChange,
    onChangePosition,
    onChangeKeepRatio,
    onChangeAlign
  } = props;

  const { t } = useTranslation();

  const handleChangeIcon = useCallback(() => {
    onChange({ ...params, hasIcon: !params.hasIcon });
  }, [params, onChange]);

  const handleChangeBorder = useCallback(() => {
    onChange({ ...params, hasBorder: !params.hasBorder });
  }, [params, onChange]);

  const handleChangeLink = (value: string) => {
    onChange({ ...params, actionType: 'link', url: value }, true);
  };

  const handleChangeStoryId = (value: string) => {
    onChange({ ...params, actionType: 'story', storyId: value }, true);
  };

  const handleChangeCustomFields = (value: { [key: string]: string }) => {
    onChange({ ...params, actionType: 'custom', customFields: value }, true);
  };

  const handleChange = (field: string, isIncreased?: boolean) => (value: any) => {
    let newParams = JSON.parse(JSON.stringify(params));

    newParams = {
      ...newParams,
      [field]: isIncreased ? getScalableValue(value, REDUCE_INDEX) : value
    };

    if (isIncreased) {
      if (!newParams.editor) {
        newParams.editor = {};
      }
      newParams.editor[field] = value;
    }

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
          <ControlGroup isLocked={keepRatio} onLockChange={onChangeKeepRatio}>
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
            type="text"
            value={position.rotate ? Math.round(position.rotate) : 0}
            valuePostfix="°"
            onChange={handleChangePosition('rotate')}
          />
          <SettingsInput
            icon={<Icon name="border-radius" />}
            postfix="px"
            type="number"
            value={params.editor?.borderRadius ?? params.borderRadius}
            onChange={handleChange('borderRadius', true)}
          />
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.buttonColor')}>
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

      <SettingsBox.Group title={t('editor.buttonText')}>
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
              value={params.editor?.fontSize ?? params.fontSize}
              onChange={handleChange('fontSize', true)}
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

      <SettingsBox.SwitchableGroup
        isChecked={params.hasBorder}
        title={t('editor.border')}
        onToggle={handleChangeBorder}
      >
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker
              availableTypes={[BackgroundColorType.COLOR]}
              value={params.borderColor}
              onChange={handleChange('borderColor')}
            />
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
            value={params.editor?.borderWidth ?? params.borderWidth}
            onChange={handleChange('borderWidth', true)}
          />
        </SettingsBox.Field>
      </SettingsBox.SwitchableGroup>

      <SettingsBox.SwitchableGroup
        isChecked={params.hasIcon}
        title={t('editor.icon')}
        onToggle={handleChangeIcon}
      >
        <ControlGroup>
          <MaterialIconsPicker
            value={params.icon}
            viewType="group"
            onChange={handleChange('icon')}
          />
          <SettingsInput
            grow
            icon={<IconResize />}
            max={200}
            min={10}
            postfix="px"
            type="number"
            value={params.editor?.iconSize ?? params.iconSize}
            onChange={handleChange('iconSize', true)}
          />
        </ControlGroup>
      </SettingsBox.SwitchableGroup>

      <SettingsBox.Group title={t('editor.linkAndAction')}>
        <LinkAndActionSelect
          params={params}
          onChangeCustomFields={handleChangeCustomFields}
          onChangeLink={handleChangeLink}
          onChangeStoryId={handleChangeStoryId}
        />
      </SettingsBox.Group>
    </>
  );
});

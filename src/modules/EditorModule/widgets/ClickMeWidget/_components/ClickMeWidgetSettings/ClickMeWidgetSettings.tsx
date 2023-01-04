import React, { useCallback, useMemo, useState } from 'react';
import {
  SettingsBox,
  ColorPicker,
  MaterialIconsPicker,
  ThicknessIcon,
  DropIcon,
  FontSizeIcon
} from '@modules';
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
  STORY_POSITION,
  GroupsType
} from '@features';
import { FONT_STYLES, FONT_SIZE_LIMITS } from '@features/stories/editorSettings/constants';
import { getChangedOpacityColor, getOpacityFromColor } from '@modules/EditorModule/utils';
import { SettingsFontSelector } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { Icon, IconResize } from '@components';
import { ClickMeWidgetParamsType } from '../../_types';
import './ClickMeWidgetSettings.scss';
import { LinkAndActionSelect } from './_components/LinkAndActionSelect';

export interface ClickMeWidgetSettingsProps {
  id: string;
  keepRatio: boolean;
  params: ClickMeWidgetParamsType;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  onChangePosition(params: WidgetPositionType, stopSaveImage?: boolean): void;
  onChange(params: ClickMeWidgetParamsType, stopSaveImage?: boolean): void;
  onChangeKeepRatio(isKeeping: boolean): void;
}

export const ClickMeWidgetSettings = React.memo((props: ClickMeWidgetSettingsProps) => {
  const {
    params,
    position,
    keepRatio,
    positionLimits,
    onChange,
    onChangePosition,
    onChangeKeepRatio
  } = props;

  const { t } = useTranslation();
  const { type } = useParams<{ type: GroupsType }>();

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

  const handleChange = (field: string) => (value: any) => {
    onChange({
      ...params,
      [field]: value
    });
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
              value={position.realHeight}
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
            value={params.borderRadius}
            onChange={handleChange('borderRadius')}
          />
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.buttonColor')}>
        <ControlGroup sub>
          <ColorPicker value={params.backgroundColor} onChange={handleChange('backgroundColor')} />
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

      <SettingsBox.SwitchableGroup
        isChecked={params.hasBorder}
        title={t('editor.border')}
        onToggle={handleChangeBorder}
      >
        <SettingsBox.Field>
          <ControlGroup sub>
            <ColorPicker
              onlyColor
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
            value={params.borderWidth}
            onChange={handleChange('borderWidth')}
          />
        </SettingsBox.Field>
      </SettingsBox.SwitchableGroup>

      <SettingsBox.SwitchableGroup
        isChecked={params.hasIcon}
        title={t('editor.icon')}
        onToggle={handleChangeIcon}
      >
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

        {/* <MaterialIconsPicker value={params.icon} onChange={handleChange('icon')} /> */}
      </SettingsBox.SwitchableGroup>

      <SettingsBox.Group title={t('editor.linkAndAction')}>
        <LinkAndActionSelect
          isActionFrist={type === GroupsType.ONBOARDING}
          params={params}
          onChangeLink={handleChangeLink}
          onChangeStoryId={handleChangeStoryId}
        />
      </SettingsBox.Group>
    </>
  );
});

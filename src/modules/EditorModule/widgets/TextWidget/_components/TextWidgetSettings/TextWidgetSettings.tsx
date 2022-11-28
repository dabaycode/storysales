import React, { useCallback, useMemo, useEffect } from 'react';
import { SettingsBox, ColorPicker, DropIcon, FontSizeIcon } from '@modules';
import { TextWidgetParamsType } from '@modules/EditorModule/widgets/TextWidget/_types';
import {
  getAlignHorizontalPosition,
  getAlignVerticalPosition,
  STORY_POSITION,
  WidgetPositionType
} from '@features';
import {
  ControlGroup,
  SettingsInput,
  SettingsSelect,
  SettingsTextarea,
  SettingsSlider,
  SettingsTextAlign,
  SettingAlignOnChangeType,
  SettingsAlign
} from '@features/stories/editorSettings/components';
import { FONT_STYLES, FONT_SIZE_LIMITS } from '@features/stories/editorSettings/constants';
import { getChangedOpacityColor, getOpacityFromColor } from '@modules/EditorModule/utils';
import { SettingsFontSelector } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { useTranslation } from 'react-i18next';
import { Icon } from '@components';
import { useElementSize } from '@hooks';

type Props = {
  id: string;
  onChange(params: TextWidgetParamsType): void;
  onChangePosition(params: WidgetPositionType): void;
  position: WidgetPositionType;
  params: TextWidgetParamsType;
};

export const TextWidgetSettings: React.FC<Props> = (props) => {
  const { id, params, position, onChangePosition, onChange } = props;

  const elementSize = useElementSize(id, position);

  const { t } = useTranslation();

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

  const fontOpacity = useMemo(() => {
    if (params.color.type === 'color') {
      return getOpacityFromColor(params.color.value);
    }

    return 100;
  }, [params.color]);

  useEffect(() => {
    onChangePosition({
      ...position,
      width: +position.width,
      height: elementSize.height,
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
        <SettingsBox.Field>
          <SettingsSlider
            title={t('editor.opacity')}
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

      <SettingsBox.Group title={t('editor.title')}>
        <SettingsBox.Field>
          <SettingsTextarea value={params.text} onChange={handleChange('text')} />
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
              value={fontOpacity}
              onChange={handleChangeOpacity('color')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <SettingsTextAlign value={params.align} onChange={handleChange('align')} />
        </SettingsBox.Field>
      </SettingsBox.Group>

      <SettingsBox.SwitchableGroup
        isChecked={params.withFill}
        title={t('editor.fillBackground')}
        onToggle={handleChangeFill}
      >
        <ControlGroup sub>
          <ColorPicker
            value={params.backgroundColor}
            withoutImage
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
      </SettingsBox.SwitchableGroup>
    </>
  );
};

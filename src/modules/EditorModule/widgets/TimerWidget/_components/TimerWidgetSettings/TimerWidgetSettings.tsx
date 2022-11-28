import React, { useEffect, useCallback } from 'react';
import block from 'bem-cn';
import {
  SettingsTextarea,
  ControlGroup,
  SettingsInput,
  SettingAlignOnChangeType,
  SettingsAlign
} from '@features/stories/editorSettings/components';
import { SettingsBox, TimerWidgetParamsType, WidgetThemes, WidgetThemesColor } from '@modules';
import {
  WidgetPositionType,
  WidgetPositionLimitsType,
  getAlignHorizontalPosition,
  getAlignVerticalPosition,
  STORY_POSITION
} from '@features';
import './TimerWidgetSettings.scss';
import { useAppDispatch } from '@store';
import { storiesSlice } from '@features/stories/storiesSlice';
import { DateTime } from 'luxon';
import { useTranslation } from 'react-i18next';
import { Drop } from '@custom';
import { Icon, Datepicker } from '@components';
import { useElementSize } from '@hooks';

const b = block('TimerWidgetSettings');

interface Props {
  id: string;
  params: TimerWidgetParamsType;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  onChangePosition(params: WidgetPositionType): void;
  onChange(params: TimerWidgetParamsType): void;
}

export const TimerWidgetSettings: React.FunctionComponent<Props> = (props) => {
  const { id, params, position, positionLimits, onChange, onChangePosition } = props;

  const elementSize = useElementSize(id, position);

  const handleChangeColor = (color: string) => {
    onChange({ ...params, color });
  };

  const handleChangeText = (value: string) => {
    onChange({ ...params, text: value });
  };

  const handleChangeDate = ({ value }: any) => {
    onChange({ ...params, time: DateTime.fromJSDate(value).toUTC().toMillis() });
  };

  const handleChangePosition = (field: string) => (value: any) => {
    if (positionLimits.keepRatio && positionLimits.ratioIndex) {
      if (field === 'width') {
        onChangePosition({
          ...position,
          width: value,
          height: Math.round(value / positionLimits.ratioIndex)
        });
      } else if (field === 'height') {
        onChangePosition({
          ...position,
          width: Math.round(value * positionLimits.ratioIndex),
          height: value
        });
      }
    } else {
      onChangePosition({
        ...position,
        [field]: value
      });
    }
  };

  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const handleDropOpen = useCallback(
    (isOpen: boolean) => {
      dispatch(storiesSlice.actions.setIsPickerOpen(isOpen));
    },
    [dispatch]
  );

  useEffect(() => {
    onChangePosition({
      ...position,
      width: +position.width,
      height: elementSize.height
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

      <SettingsBox.Group title={t('editor.title')}>
        <SettingsTextarea value={params.text} onChange={handleChangeText} />
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.finishDate')}>
        <Datepicker
          className={b('timer')}
          dropdownPosition="left"
          handleOpen={handleDropOpen}
          id="TimerWidgetSettings"
          label=""
          theme="dark"
          value={new Date(params.time)}
          withTime
          onChange={handleChangeDate}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.themes')}>
        <Drop
          control={<WidgetThemesColor color={params.color} hasDarkBackground />}
          handleOpen={handleDropOpen}
        >
          <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
        </Drop>
      </SettingsBox.Group>
    </>
  );
};

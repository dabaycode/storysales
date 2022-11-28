import React, { memo, useCallback, useEffect } from 'react';
import { Emoji } from 'emoji-mart';
import { SettingsBox, WidgetThemes, WidgetThemesColor, EmojiWidget } from '@modules';
import { storiesSlice } from '@features/stories/storiesSlice';
import { useAppDispatch } from '@store';
import {
  SettingsTextarea,
  ControlGroup,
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
import { useTranslation } from 'react-i18next';
import { Button, Icon } from '@components';
import { Drop } from '@custom';
import { useElementSize } from '@hooks';
import { SliderWidgetParamsType } from '../../_types';

type PropsType = {
  id: string;
  params: SliderWidgetParamsType;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  onChangePosition(params: WidgetPositionType): void;
  onChange: (params: any) => void;
};

export const SliderWidgetSettings = memo(
  ({
    id,
    params,
    params: { text, color, emoji },
    position,
    positionLimits,
    onChangePosition,
    onChange
  }: PropsType) => {
    const elementSize = useElementSize(id, position);

    const { t } = useTranslation();

    const handleChangeText = useCallback(
      (value) => {
        onChange({ ...params, text: value });
      },
      [params, onChange]
    );

    const handleChangeColor = useCallback(
      (newColor) => {
        onChange({ ...params, color: newColor });
      },
      [params, onChange]
    );

    const handleChangeEmoji = useCallback(
      (newEmoji) => {
        onChange({ ...params, emoji: { name: newEmoji.id, unicode: newEmoji.unified } });
      },
      [params, onChange]
    );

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

    const handleDropOpen = useCallback(
      (isOpen: boolean) => {
        dispatch(storiesSlice.actions.setIsPickerOpen(isOpen));
      },
      [dispatch]
    );

    useEffect(() => {
      onChangePosition({
        ...position,
        realWidth: +position.width,
        realHeight: elementSize.height
      });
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
          <SettingsTextarea value={text || ''} onChange={handleChangeText} />
        </SettingsBox.Group>

        <SettingsBox.Group title={t('editor.emoji')}>
          <Drop
            control={
              <Button className="box-button1" color="black" iconName="xxx" onlyIcon>
                <Emoji emoji={emoji.name} set="apple" size={24} />
              </Button>
            }
            handleOpen={handleDropOpen}
          >
            <EmojiWidget selectedEmoji={emoji.name} onChange={handleChangeEmoji} />
          </Drop>
        </SettingsBox.Group>

        <SettingsBox.Group title={t('editor.themes')}>
          <Drop
            control={<WidgetThemesColor color={color} hasDarkBackground />}
            handleOpen={handleDropOpen}
          >
            <WidgetThemes selectedColor={color} onChange={handleChangeColor} />
          </Drop>
        </SettingsBox.Group>
      </>
    );
  }
);

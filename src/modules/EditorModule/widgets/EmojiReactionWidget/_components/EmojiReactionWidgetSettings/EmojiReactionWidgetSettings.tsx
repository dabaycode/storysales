import React, { useEffect, useState, useCallback } from 'react';
import block from 'bem-cn';
import { Emoji, EmojiData } from 'emoji-mart';
import { SettingsBox, EmojiWidget, WidgetThemes, WidgetThemesColor } from '@modules';
import { storiesSlice } from '@features/stories/storiesSlice';
import { useAppDispatch } from '@store';
import {
  ControlGroup,
  SettingAlignOnChangeType,
  SettingsAlign,
  SettingsInput
} from '@features/stories/editorSettings/components';
import {
  getAlignHorizontalPosition,
  getAlignVerticalPosition,
  STORY_POSITION,
  WidgetPositionLimitsType,
  WidgetPositionType
} from '@features';
import { useTranslation } from 'react-i18next';
import { Drop } from '@custom';
import { Icon } from '@components';
import { useElementSize } from '@hooks';
import { EmojiReactionWidgetParamsType } from '../../_types';
import './EmojiReactionWidgetSettings.scss';

const b = block('EmojiReactionWidgetSettings');

interface Props {
  id: string;
  params: EmojiReactionWidgetParamsType;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  onChange(params: EmojiReactionWidgetParamsType): void;
  onChangePosition(params: WidgetPositionType): void;
}

export const EmojiReactionWidgetSettings: React.FunctionComponent<Props> = (props) => {
  const { id, params, position, positionLimits, onChangePosition, onChange } = props;

  const elementSize = useElementSize(id, position);

  const { t } = useTranslation();

  const handleChangeColor = (color: string) => {
    onChange({ ...params, color });
  };

  const handleRemoveEmoji = (i: number) => (event: any) => {
    event.stopPropagation();
    if (params.emoji.length > 1) {
      onChange({ ...params, emoji: params.emoji.filter((emoji, index) => index !== i) });
    }
  };

  const handleAddEmoji = (emoji: EmojiData) => {
    // @ts-ignore
    onChange({ ...params, emoji: [...params.emoji, { name: emoji.id, unicode: emoji.unified }] });
  };

  const dispatch = useAppDispatch();

  const [isEmojiChangeOpen, setEmojiChangeOpen] = useState<boolean>(false);
  const [isEmojiOpen, setEmojiOpen] = useState<boolean>(false);

  const handleDropOpen = useCallback((isOpen: boolean) => {
    setEmojiOpen(isOpen);
  }, []);

  const handleDropChangeOpen = useCallback((isOpen: boolean) => {
    setEmojiChangeOpen(isOpen);
  }, []);

  const handleDropThemesOpen = useCallback(
    (isOpen: boolean) => {
      dispatch(storiesSlice.actions.setIsPickerOpen(isOpen));
    },
    [dispatch]
  );
  const handleChangePosition = (field: string) => (value: any) => {
    onChangePosition({
      ...position,
      [field]: value
    });
  };
  useEffect(() => {
    dispatch(storiesSlice.actions.setIsPickerOpen(isEmojiOpen));
  }, [isEmojiOpen, dispatch]);

  useEffect(() => {
    dispatch(storiesSlice.actions.setIsPickerOpen(isEmojiChangeOpen));
  }, [isEmojiChangeOpen, dispatch]);

  const handleChangeEmoji = (i: number) => (newEmoji: EmojiData) => {
    onChange({
      ...params,
      // @ts-ignore
      emoji: params.emoji.map((emoji, index) =>
        // @ts-ignore
        index === i ? { name: newEmoji.id, unicode: newEmoji.unified } : emoji
      )
    });
  };

  useEffect(() => {
    onChangePosition({
      ...position,
      realWidth: elementSize.width,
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
              disabled
              postfix="px"
              prefix="W"
              type="number"
              value={elementSize.width}
              onChange={handleChangePosition('width')}
            />
            <SettingsInput
              max={positionLimits.maxHeight}
              min={positionLimits.minHeight}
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

      <SettingsBox.Group title={t('editor.emoji')}>
        <div className={b('list')}>
          {params.emoji.map((emoji, index) => (
            <div className={b('item')} key={`emoji-react-${index}`}>
              <div className={b('itemEmoji')}>
                <span className={b('itemEmojiIconWrapper')}>
                  <Drop
                    control={<Emoji emoji={emoji.name} set="apple" size={18} />}
                    handleOpen={handleDropChangeOpen}
                  >
                    <EmojiWidget onChange={handleChangeEmoji(index)} />
                  </Drop>
                </span>
                <p className={b('itemEmojiTitle')}>{emoji.name}</p>
              </div>

              {params.emoji.length > 1 && (
                <button className={b('remove-btn')} onClick={handleRemoveEmoji(index)}>
                  <Icon className={b('remove-icon').toString()} color="#AFAFAF" name="delete" />
                </button>
              )}
            </div>
          ))}
          <div className={b('item', { add: true })}>
            <Drop
              control={
                <div className={b('btnContainer')}>
                  <button className={b('btn')}>
                    <Icon className={b('icon').toString()} name="add" variant="editor" />
                  </button>
                  <span className={b('addText')}>{t('editor.add')}</span>
                </div>
              }
              handleOpen={handleDropOpen}
            >
              <EmojiWidget onChange={handleAddEmoji} />
            </Drop>
          </div>
        </div>
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.themes')}>
        <div className={b('color')}>
          <Drop
            control={<WidgetThemesColor color={params.color} hasDarkBackground />}
            handleOpen={handleDropThemesOpen}
          >
            <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
          </Drop>
        </div>
      </SettingsBox.Group>
    </>
  );
};

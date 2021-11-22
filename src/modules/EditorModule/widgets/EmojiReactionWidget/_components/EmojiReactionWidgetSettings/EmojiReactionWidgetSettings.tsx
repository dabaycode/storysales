import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { Emoji, EmojiData } from 'emoji-mart';
import { SettingsBox, EmojiWidget, WidgetThemes, WidgetThemesColor } from '@modules';
import { storiesSlice } from '@features/stories/storiesSlice';
import { RootState, useAppDispatch } from '@store';
import {
  SettingsTextarea,
  ControlGroup,
  SettingsInputText,
  SettingsSelect,
  SettingsInput
} from '@features/stories/editorSettings/components';
import { WidgetPositionType } from '@features';
import { Drop } from '@custom';
import { Icon } from '@components';
import { EmojiReactionWidgetParamsType } from '../../_types';
import './EmojiReactionWidgetSettings.scss';

const b = block('EmojiReactionWidgetSettings');

interface Props {
  params: EmojiReactionWidgetParamsType;
  position: WidgetPositionType;
  onChange(params: EmojiReactionWidgetParamsType): void;
  onChangePosition(params: WidgetPositionType): void;
}

export const EmojiReactionWidgetSettings: React.FunctionComponent<Props> = (props) => {
  const { params, position, onChangePosition, onChange } = props;

  const handleChangeColor = (color: string) => {
    onChange({ ...params, color });
  };

  const handleRemoveEmoji = (i: number) => (event: any) => {
    event.stopPropagation();
    onChange({ ...params, emoji: params.emoji.filter((emoji, index) => index !== i) });
  };

  const handleAddEmoji = (emoji: EmojiData) => {
    onChange({ ...params, emoji: [...params.emoji, emoji.id || emoji.name] });
  };

  const dispatch = useAppDispatch();
  const [isEmojiOpen, setEmojiOpen] = useState<boolean>(false);

  const handleDropOpen = (isOpen: boolean) => {
    setEmojiOpen(isOpen);
  };

  const handleChangePosition = (field: string) => (value: any) => {
    onChangePosition({
      ...position,
      [field]: value
    });
  };

  useEffect(() => {
    dispatch(storiesSlice.actions.setIsPickerOpen(isEmojiOpen));
  }, [isEmojiOpen, dispatch]);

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

      <SettingsBox.Group title="Emoji">
        <div className={b('list')}>
          {params.emoji.map((emoji, index) => (
            <div className={b('item')} key={`emoji-react-${index}`}>
              <div className={b('itemEmoji')}>
                <span className={b('itemEmojiIconWrapper')}>
                  <Emoji emoji={emoji} set="apple" size={24} />
                </span>
                <p className={b('itemEmojiTitle')}>{emoji}</p>
              </div>

              <button className={b('remove-btn')} onClick={handleRemoveEmoji(index)}>
                <Icon className={b('remove-icon').toString()} color="#AFAFAF" name="delete" />
              </button>
            </div>
          ))}
          <div className={b('item', { add: true })}>
            <Drop
              control={
                <div className={b('btnContainer')}>
                  <button className={b('btn')}>
                    <Icon className={b('icon').toString()} name="add" variant="editor" />
                  </button>
                  <span className={b('addText')}>Add</span>
                </div>
              }
              handleOpen={handleDropOpen}
            >
              <EmojiWidget onChange={handleAddEmoji} />
            </Drop>
          </div>
        </div>
      </SettingsBox.Group>

      <SettingsBox.Group title="THEMES">
        <div className={b('color')}>
          <Drop control={<WidgetThemesColor color={params.color} hasDarkBackground />}>
            <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
          </Drop>
        </div>
      </SettingsBox.Group>
    </>
  );
};

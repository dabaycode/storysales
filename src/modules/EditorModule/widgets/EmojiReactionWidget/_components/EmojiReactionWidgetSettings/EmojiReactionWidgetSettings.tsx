import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { Emoji, EmojiData } from 'emoji-mart';
import { SettingsBox, EmojiWidget, WidgetThemes, WidgetThemesColor } from '@modules';
import { storiesSlice } from '@features/stories/storiesSlice';
import { RootState, useAppDispatch } from '@store';
import { Drop } from '@custom';
import { Icon } from '@components';
import { EmojiReactionWidgetParamsType } from '../../_types';
import './EmojiReactionWidgetSettings.scss';

const b = block('EmojiReactionWidgetSettings');

interface Props {
  params: EmojiReactionWidgetParamsType;
  onChange(params: EmojiReactionWidgetParamsType): void;
}

export const EmojiReactionWidgetSettings: React.FunctionComponent<Props> = (props) => {
  const { params, onChange } = props;

  const handleChangeColor = (color: string) => {
    onChange({ ...params, color });
  };

  const handleChangeEmoji = (i: number) => (newEmoji: EmojiData) => {
    onChange({
      ...params,
      emoji: params.emoji.map((emoji, index) =>
        index === i ? newEmoji.id || newEmoji.name : emoji
      )
    });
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

  useEffect(() => {
    dispatch(storiesSlice.actions.setIsPickerOpen(isEmojiOpen));
  }, [isEmojiOpen, dispatch]);

  return (
    <>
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

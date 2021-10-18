import React from 'react';
import block from 'bem-cn';
import { Emoji, EmojiData } from 'emoji-mart';
import { BoxContainerWidgetSettings, EmojiWidget, WidgetThemes, WidgetThemesColor } from '@modules';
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

  return (
    <BoxContainerWidgetSettings className={b()}>
      <div className={b('body')}>
        <div className={b('color')}>
          <Drop control={<WidgetThemesColor color={params.color} hasDarkBackground />}>
            <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
          </Drop>
        </div>
        <div className={b('divider')} />
        <div className={b('list')}>
          {params.emoji.map((emoji, index) => (
            <div className={b('item')} key={index}>
              <Drop
                control={
                  <button className={b('btn')}>
                    <button className={b('remove-btn')} onClick={handleRemoveEmoji(index)}>
                      <Icon className={b('remove-icon').toString()} name="delete" />
                    </button>
                    <Emoji emoji={emoji} set="apple" size={24} />
                  </button>
                }
              >
                <EmojiWidget onChange={handleChangeEmoji(index)} />
              </Drop>
            </div>
          ))}
          <div className={b('item')}>
            <Drop
              control={
                <button className={b('btn')}>
                  <Icon className={b('icon').toString()} name="add" variant="editor" />
                </button>
              }
            >
              <EmojiWidget onChange={handleAddEmoji} />
            </Drop>
          </div>
        </div>
      </div>
    </BoxContainerWidgetSettings>
  );
};

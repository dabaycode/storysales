import React, { memo, useCallback } from 'react';
import cn from 'classnames/bind';
import { Button } from 'components/button';
import { Input } from 'components/input';
import './SliderWidgetDropdown.scss';
import { Emoji, EmojiProps } from 'emoji-mart';
import { Drop, WidgetThemes } from '../../../_components';
import { WidgetThemesColor } from '../../../_components/WidgetThemes';
import { EmojiWidget } from '../../../_components/EmojiWidget';
import 'emoji-mart/css/emoji-mart.css';

const CLASS_NAME = 'SliderWidgetDropdown';

type PropsType = {
  params: {
    color: string;
    emoji: EmojiProps;
    text?: string;
  };
  onChange: (params: any) => void;
};

export const SliderWidgetDropdown = memo(
  ({ params, params: { color, emoji }, onChange }: PropsType) => {
    const handleChangeText = useCallback(() => {
      onChange(params);
    }, [params, onChange]);

    const handleChangeColor = useCallback(
      (newColor) => {
        onChange({ ...params, color: newColor });
      },
      [params, onChange]
    );

    const handleChangeEmoji = useCallback(
      (newEmoji) => {
        onChange({ ...params, emoji: newEmoji });
      },
      [params, onChange]
    );

    return (
      <div className={cn(CLASS_NAME)}>
        <Input
          className={cn('box-textarea', `${CLASS_NAME}__text`)}
          color="black"
          resize="none"
          rows={4}
          type="textarea"
          value="How are you?"
          onChange={handleChangeText}
        />
        <div className={cn(`${CLASS_NAME}__buttons`)}>
          <Drop
            control={
              <Button className="box-button1" color="black" iconName="xxx" onlyIcon>
                <Emoji emoji={emoji} set="apple" size={24} theme="dark" />
              </Button>
            }
            dropdown={<EmojiWidget selectedEmoji={emoji} onChange={handleChangeEmoji} />}
          />
          <Drop
            control={<WidgetThemesColor color={color} hasDarkBackground />}
            dropdown={<WidgetThemes selectedColor={color} onChange={handleChangeColor} />}
          />
        </div>
      </div>
    );
  }
);

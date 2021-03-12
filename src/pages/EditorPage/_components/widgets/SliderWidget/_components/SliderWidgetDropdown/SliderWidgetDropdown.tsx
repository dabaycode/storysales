import React, { memo, useCallback } from 'react';
import cn from 'classnames/bind';
import { Emoji } from 'emoji-mart';
import { Button, Input } from '@components';
import { Drop } from '@custom';
import { WidgetThemes } from '../../../_components';
import { WidgetThemesColor } from '../../../_components/WidgetThemes';
import { EmojiWidget } from '../../../_components/EmojiWidget';
import { SliderWidgetParamsType } from '../../_types';

import './SliderWidgetDropdown.scss';

const CLASS_NAME = 'SliderWidgetDropdown';

type PropsType = {
  params: SliderWidgetParamsType;
  onChange: (params: any) => void;
};

export const SliderWidgetDropdown = memo(
  ({ params, params: { text, color, emoji }, onChange }: PropsType) => {
    const handleChangeText = useCallback(
      (event) => {
        onChange({ ...params, text: event.target.value });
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
        onChange({ ...params, emoji: newEmoji });
      },
      [params, onChange]
    );

    return (
      <div className={cn(CLASS_NAME)}>
        <Input
          className={cn('box-textarea', `${CLASS_NAME}__text`)}
          color="black"
          inputClassName={cn(`${CLASS_NAME}__input`)}
          resize="none"
          rows={4}
          type="textarea"
          value={text}
          onChange={handleChangeText}
        />
        <div className={cn(`${CLASS_NAME}__buttons`)}>
          <Drop
            control={
              <Button className="box-button1" color="black" iconName="xxx" onlyIcon>
                <Emoji emoji={emoji} set="apple" size={24} />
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

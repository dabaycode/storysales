import React, { memo, useCallback } from 'react';
import cn from 'classnames/bind';
import { Emoji } from 'emoji-mart';
import { SettingsBox, WidgetThemes, WidgetThemesColor, EmojiWidget } from '@modules';
import { Button, Input } from '@components';
import { Drop } from '@custom';
import { SliderWidgetParamsType } from '../../_types';

import './SliderWidgetSettings.scss';

const CLASS_NAME = 'SliderWidgetSettings';

type PropsType = {
  params: SliderWidgetParamsType;
  onChange: (params: any) => void;
};

export const SliderWidgetSettings = memo(
  ({ params, params: { text, color, emoji }, onChange }: PropsType) => {
    const handleChangeText = useCallback(
      ({ value }) => {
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
        onChange({ ...params, emoji: newEmoji });
      },
      [params, onChange]
    );

    return (
      <>
        <SettingsBox.Group title="Title">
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
        </SettingsBox.Group>

        <SettingsBox.Group title="Emoji">
          <Drop
            control={
              <Button className="box-button1" color="black" iconName="xxx" onlyIcon>
                <Emoji emoji={emoji} set="apple" size={24} />
              </Button>
            }
          >
            <EmojiWidget selectedEmoji={emoji} onChange={handleChangeEmoji} />
          </Drop>
        </SettingsBox.Group>

        <SettingsBox.Group title="Themes">
          <Drop control={<WidgetThemesColor color={color} hasDarkBackground />}>
            <WidgetThemes selectedColor={color} onChange={handleChangeColor} />
          </Drop>
        </SettingsBox.Group>
      </>
    );
  }
);

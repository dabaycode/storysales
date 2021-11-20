import React, { memo, useCallback, useState, useEffect } from 'react';
import { Emoji } from 'emoji-mart';
import { SettingsBox, WidgetThemes, WidgetThemesColor, EmojiWidget } from '@modules';
import { storiesSlice } from '@features/stories/storiesSlice';
import { RootState, useAppDispatch } from '@store';
import { SettingsTextarea } from '@features/stories/editorSettings/components';
import { Button, Input } from '@components';
import { Drop } from '@custom';
import { SliderWidgetParamsType } from '../../_types';

type PropsType = {
  params: SliderWidgetParamsType;
  onChange: (params: any) => void;
};

export const SliderWidgetSettings = memo(
  ({ params, params: { text, color, emoji }, onChange }: PropsType) => {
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
        onChange({ ...params, emoji: newEmoji });
      },
      [params, onChange]
    );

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
        <SettingsBox.Group title="Title">
          <SettingsTextarea value={text || ''} onChange={handleChangeText} />
        </SettingsBox.Group>

        <SettingsBox.Group title="Emoji">
          <Drop
            control={
              <Button className="box-button1" color="black" iconName="xxx" onlyIcon>
                <Emoji emoji={emoji} set="apple" size={24} />
              </Button>
            }
            handleOpen={handleDropOpen}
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

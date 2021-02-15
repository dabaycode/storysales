import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import './EmojiWidget.scss';
import 'emoji-mart/css/emoji-mart.css';
import { Picker } from 'emoji-mart';

const CLASS_NAME = 'EmojiWidget';

type PropsType = {
  selectedEmoji?: any;
  onChange: (color: string) => void;
};

export const EmojiWidget = memo(({ selectedEmoji, onChange }: PropsType) => {
  const handleChange = useCallback(
    (emoji) => {
      onChange(emoji);
    },
    [onChange]
  );
  return (
    <div className={cn(CLASS_NAME)}>
      <div className={cn(`${CLASS_NAME}__title`)}>Emoji</div>
      <div className={cn(`${CLASS_NAME}__emoji`)}>
        <Picker
          emoji="point_up"
          set="apple"
          theme="dark"
          title="Pick your emoji…"
          onSelect={handleChange}
        />
      </div>
    </div>
  );
});

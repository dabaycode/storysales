import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import './EmojiWidget.scss';
import { Picker, EmojiProps } from 'emoji-mart';

const CLASS_NAME = 'EmojiWidget';

type PropsType = {
  selectedEmoji?: string;
  // selectedEmoji?: EmojiProps;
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
          emoji={selectedEmoji}
          set="apple"
          theme="dark"
          title="Pick your emoji…"
          onSelect={handleChange}
        />
      </div>
    </div>
  );
});

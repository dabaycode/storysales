import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import './EmojiWidget.scss';
import Picker from '@emoji-mart/react';
import data from '@emoji-mart/data';

const CLASS_NAME = 'EmojiWidget';

type PropsType = {
  selectedEmoji?: string;
  onChange: (emoji: any) => void;
};

export const EmojiWidget = memo(({ selectedEmoji, onChange }: PropsType) => {
  const handleChange = useCallback(
    (emoji: any) => {
      onChange(emoji);
    },
    [onChange]
  );
  return (
    <div className={cn(CLASS_NAME)}>
      <div className={cn(`${CLASS_NAME}__emoji`)}>
        <Picker
          data={data}
          emojiSize={18}
          locale="en"
          previewPosition="none"
          skinTonePosition="none"
          theme="dark"
          onEmojiSelect={handleChange}
        />
      </div>
    </div>
  );
});

import React, { memo } from 'react';
import cn from 'classnames';
import './EmojiWidget.scss';

const CLASS_NAME = 'EmojiWidget';

type PropsType = {
  selectedEmoji?: string;
  onChange: (color: string) => void;
};

export const EmojiWidget = memo(({ selectedEmoji, onChange }: PropsType) => (
  <div className={cn(CLASS_NAME)}>
    <div className={cn(`${CLASS_NAME}__title`)}>THEMES</div>
    <div className={cn(`${CLASS_NAME}__emoji`)}>EmojiWidget</div>
  </div>
));

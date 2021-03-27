import React from 'react';

type PropsType = {
  className?: string;
};

export const EditorEmojiTab = ({ className = '' }: PropsType) => (
  <>
    <div className={className}>EditorEmojiTab</div>
  </>
);

import React from 'react';
import { WidgetList, WidgetItem } from './WidgetList/WidgetList';

type PropsType = {
  className?: string;
};

export const EditorEmojiTab = ({ className = '' }: PropsType) => (
  <WidgetList>
    <WidgetItem>EditorEmojiTab</WidgetItem>
  </WidgetList>
);

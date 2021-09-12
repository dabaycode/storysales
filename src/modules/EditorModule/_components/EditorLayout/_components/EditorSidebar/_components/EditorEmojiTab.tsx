import React from 'react';
import { GiphyWidgetList } from '@modules';
import { WidgetList } from './WidgetList/WidgetList';

type PropsType = {
  className?: string;
};

export const EditorEmojiTab = ({ className = '' }: PropsType) => (
  <WidgetList>
    <GiphyWidgetList />
  </WidgetList>
);

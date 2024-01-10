import React from 'react';
import { GiphyWidgetList } from '@modules';
import { WidgetList } from './WidgetList/WidgetList';

export function EditorEmojiTab() {
  return (
    <WidgetList>
      <GiphyWidgetList />
    </WidgetList>
  );
}

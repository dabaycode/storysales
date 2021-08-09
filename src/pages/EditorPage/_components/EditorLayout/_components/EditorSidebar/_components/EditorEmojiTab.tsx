import React from 'react';
import { GiphyWidgetList } from '@pages';
import { WidgetList, WidgetItem } from './WidgetList/WidgetList';

type PropsType = {
  className?: string;
};

export const EditorEmojiTab = ({ className = '' }: PropsType) => (
  <WidgetList>
    <GiphyWidgetList />
  </WidgetList>
);

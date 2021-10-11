import React from 'react';
import { EllipseWidget, RectangleWidget, TextWidget } from '@modules';
import { useAppDispatch } from '@store';
import { storiesSlice, StoryObjectType } from '@features';
import StoryWidgetFactory from '../../../../../../../features/stories/utils/StoryWidgetFactory';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorSimpleTab = () => {
  const dispatch = useAppDispatch();

  const createObject = (type: StoryObjectType) => (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatch(storiesSlice.actions.addStoryWidget(storyWidgetFactory.make(type)));
    e.currentTarget.blur();
  };

  return (
    <WidgetList>
      <WidgetItem onClick={createObject(StoryObjectType.TEXT)}>
        <TextWidget isReadOnly readOnlyTitle="Text" />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.RECTANGLE)}>
        <RectangleWidget isReadOnly readOnlyTitle="Rectangle" />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.ELLIPSE)}>
        <EllipseWidget isReadOnly readOnlyTitle="Ellipse" />
      </WidgetItem>
    </WidgetList>
  );
};

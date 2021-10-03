import React from 'react';
import { EllipseWidget, RectangleWidget, TextWidget } from '@modules';
import { useAppDispatch } from '@store';
import { storiesSlice, StoryObjectType } from '@features';
import StoryWidgetFactory from '../../../../../../../features/stories/utils/StoryWidgetFactory';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorSimpleTab = () => {
  const dispatch = useAppDispatch();

  const createText = () =>
    dispatch(storiesSlice.actions.addStoryWidget(storyWidgetFactory.make(StoryObjectType.TEXT)));

  const createRectangle = () =>
    dispatch(
      storiesSlice.actions.addStoryWidget(storyWidgetFactory.make(StoryObjectType.RECTANGLE))
    );

  const createEllipse = () =>
    dispatch(storiesSlice.actions.addStoryWidget(storyWidgetFactory.make(StoryObjectType.ELLIPSE)));

  return (
    <WidgetList>
      <WidgetItem onClick={createText}>
        <TextWidget isReadOnly readOnlyTitle="Text" />
      </WidgetItem>
      <WidgetItem onClick={createRectangle}>
        <RectangleWidget isReadOnly readOnlyTitle="Rectangle" />
      </WidgetItem>
      <WidgetItem onClick={createEllipse}>
        <EllipseWidget isReadOnly readOnlyTitle="Ellipse" />
      </WidgetItem>
    </WidgetList>
  );
};

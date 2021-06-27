import React from 'react';
import { EllipseWidget, RectangleWidget, TextWidget } from '../../../../widgets';
import { useAppDispatch } from '../../../../../../../redux/store';
import editorSlice, {
  StoryObjectType
} from '../../../../../../../redux/features/editorFeature/editorSlice';
import createStoryObject from '../../../../../../../redux/features/editorFeature/utils/createStoryObject';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';

export const EditorSimpleTab = () => {
  const dispatch = useAppDispatch();

  const createText = () =>
    dispatch(editorSlice.actions.pushObject(createStoryObject(StoryObjectType.TEXT)));

  const createRectangle = () =>
    dispatch(editorSlice.actions.pushObject(createStoryObject(StoryObjectType.RECTANGLE)));

  const createEllipse = () =>
    dispatch(editorSlice.actions.pushObject(createStoryObject(StoryObjectType.ELLIPSE)));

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

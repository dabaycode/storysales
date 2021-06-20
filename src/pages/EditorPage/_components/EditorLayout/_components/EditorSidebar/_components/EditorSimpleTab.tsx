import React from 'react';
import { EllipseWidget, RectangleWidget, TextWidget } from '../../../../widgets';
import { useAppDispatch } from '../../../../../../../redux/store';
import editorSlice from '../../../../../../../redux/features/editorFeature/editorSlice';
import { WidgetList, WidgetItem } from './WidgetList/WidgetList';

export const EditorSimpleTab = () => {
  const dispatch = useAppDispatch();

  const createRectangle = () =>
    dispatch(
      editorSlice.actions.pushObject({
        position: {
          left: '50%',
          top: '50%',
          width: '200px',
          height: '200px',
          rotation: '0deg'
        },
        size: {
          width: 150,
          height: 100
        },
        rotate: 0
      })
    );

  return (
    <WidgetList>
      <WidgetItem onClick={createRectangle}>
        <TextWidget isReadOnly readOnlyTitle="Text" />
      </WidgetItem>
      <WidgetItem onClick={createRectangle}>
        <RectangleWidget isReadOnly readOnlyTitle="Rectangle" />
      </WidgetItem>
      <WidgetItem onClick={createRectangle}>
        <EllipseWidget isReadOnly readOnlyTitle="Ellipse" />
      </WidgetItem>
    </WidgetList>
  );
};

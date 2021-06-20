import React from 'react';
import { EllipseWidget, RectangleWidget, TextWidget } from '../../../../widgets';
import { WidgetList, WidgetItem } from './WidgetList/WidgetList';

export const EditorWidgetsTab = () => (
  <WidgetList>
    <WidgetItem>
      <TextWidget isReadOnly readOnlyTitle="Text" />
    </WidgetItem>
    <WidgetItem>
      <RectangleWidget isReadOnly readOnlyTitle="Rectangle" />
    </WidgetItem>
    <WidgetItem>
      <EllipseWidget isReadOnly readOnlyTitle="Ellipse" />
    </WidgetItem>
  </WidgetList>
);

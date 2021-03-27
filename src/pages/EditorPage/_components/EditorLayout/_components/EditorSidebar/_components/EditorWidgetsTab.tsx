import React from 'react';
import { EllipseWidget, RectangleWidget, TextWidget } from '../../../../widgets';

type PropsType = {
  className?: string;
};

export const EditorWidgetsTab = ({ className = '' }: PropsType) => (
  <>
    <div className={className}>
      <TextWidget isReadOnly readOnlyTitle="Text" />
    </div>
    <div className={className}>
      <RectangleWidget isReadOnly readOnlyTitle="Rectangle" />
    </div>
    <div className={className}>
      <EllipseWidget isReadOnly readOnlyTitle="Ellipse" />
    </div>
  </>
);

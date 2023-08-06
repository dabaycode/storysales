import { COPY_WIDGET_DEVIATION } from '@features/consts';
import { nanoid } from 'nanoid';
import { EditorWidgetObjectType } from '../types';

export const makeNewWidgetFromExist = (
  widget: EditorWidgetObjectType,
  copyDeviation = COPY_WIDGET_DEVIATION
) => ({
  ...widget,
  editorPosition: {
    ...widget.editorPosition,
    origin: {
      width: widget.editorPosition.origin?.width ?? 0,
      height: widget.editorPosition.origin?.height ?? 0,
      x: widget.editorPosition.x + copyDeviation,
      y: widget.editorPosition.y + copyDeviation
    },
    x: widget.editorPosition.x + copyDeviation,
    y: widget.editorPosition.y + copyDeviation
  },
  id: `W${nanoid()}`
});

import { COPY_WIDGET_DEVIATION } from '@features/consts';
import { nanoid } from 'nanoid';
import { EditorWidgetObjectType } from '../types';

export const makeNewWidgetFromExist = (
  widget: EditorWidgetObjectType,
  copyDeviation = COPY_WIDGET_DEVIATION
) => ({
  ...widget,
  position: {
    ...widget.position,
    origin: {
      width: widget.position.origin?.width ?? 0,
      height: widget.position.origin?.height ?? 0,
      x: widget.position.x + copyDeviation,
      y: widget.position.y + copyDeviation
    },
    x: widget.position.x + copyDeviation,
    y: widget.position.y + copyDeviation
  },
  id: `W${nanoid()}`
});

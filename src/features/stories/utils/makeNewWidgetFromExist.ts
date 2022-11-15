import { COPY_WIDGET_DEVIATION } from '@features/consts';
import { nanoid } from 'nanoid';
import { WidgetType } from '../types';

export const makeNewWidgetFromExist = (
  widget: WidgetType,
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
    center: {
      x: widget.position.center.x + copyDeviation,
      y: widget.position.center.y + copyDeviation
    },
    x: widget.position.x + copyDeviation,
    y: widget.position.y + copyDeviation
  },
  id: `W${nanoid()}`
});

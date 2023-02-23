import { COPY_WIDGET_DEVIATION } from '@features/consts';
import { WidgetObjectType } from '@storysdk/react';
import { nanoid } from 'nanoid';

export const makeNewWidgetFromExist = (
  widget: WidgetObjectType,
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

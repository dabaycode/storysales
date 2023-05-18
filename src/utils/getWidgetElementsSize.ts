import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';
import { calculateElementSize, calculateElementSizeByHeight } from '@modules';
import { WidgetElementsSizes } from '@features/stories/utils';

export const calulateValues = (obj: any, widget: WidgetObjectType) => {
  for (const k in obj) {
    if (typeof obj[k] == 'object' && obj[k] !== null) {
      calulateValues(obj[k], widget);
    } else if (typeof obj[k] === 'number') {
      obj[k] =
        widget.content.type === WidgetsTypes.EMOJI_REACTION
          ? calculateElementSizeByHeight(widget.position, widget.positionLimits, obj[k])
          : calculateElementSize(widget.position, widget.positionLimits, obj[k]);
    }
  }
};

export const getInitWidgetSizes = (type: WidgetsTypes) => {
  if (type in WidgetElementsSizes) {
    // @ts-ignore
    return WidgetElementsSizes[type];
  }

  return undefined;
};

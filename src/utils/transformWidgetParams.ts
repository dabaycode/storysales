import { getReducedValue } from '@features';
import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';

export const makeWidgetsUsual = (widgets: WidgetObjectType[]) =>
  widgets.map((widget) => {
    switch (widget.content.type) {
      case WidgetsTypes.SWIPE_UP:
        return {
          ...widget,
          content: {
            ...widget.content,
            params: {
              ...widget.content.params,
              fontSize: getReducedValue(widget.content.params.fontSize),
              iconSize: getReducedValue(widget.content.params.iconSize)
            }
          }
        };
      case WidgetsTypes.CLICK_ME:
        return {
          ...widget,
          content: {
            ...widget.content,
            params: {
              ...widget.content.params,
              fontSize: getReducedValue(widget.content.params.fontSize),
              iconSize: getReducedValue(widget.content.params.iconSize)
            }
          }
        };
      default:
        return widget;
    }
  });

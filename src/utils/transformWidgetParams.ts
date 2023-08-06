import { EditorWidgetObjectType, getReducedValue } from '@features';
import { WidgetsTypes } from '@storysdk/react';

export const makeWidgetsUsual = (widgets: EditorWidgetObjectType[]) =>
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

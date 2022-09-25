import { getReducedValue, WidgetType } from '@features';

export const makeWidgetsUsual = (widgets: WidgetType[]) =>
  widgets.map((widget) => {
    switch (widget.content.type) {
      case 'swipe_up':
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
      case 'click_me':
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

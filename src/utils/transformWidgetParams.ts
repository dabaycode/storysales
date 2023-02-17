import { getReducedValue, StoryObjectType, Widget } from '@features';

export const makeWidgetsUsual = (widgets: Widget[]) =>
  widgets.map((widget) => {
    switch (widget.content.type) {
      case StoryObjectType.SWIPE_UP:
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
      case StoryObjectType.CLICK_ME:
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

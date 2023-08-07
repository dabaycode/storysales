import { EditorWidgetObjectType } from '@features';
import { getRenderContent } from '@utils';

export const makeWidgetsUsual = (widgets: EditorWidgetObjectType[]) =>
  widgets.map((widget) => ({
    ...widget,
    content: getRenderContent(widget.content)
  }));

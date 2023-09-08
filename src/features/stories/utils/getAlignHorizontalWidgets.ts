import { EditorWidgetObjectType, ElementHorizontalAlign, GroupPositionType } from '../types';
import { getAlignHorizontalPosition } from './getAlignHorizontalPosition';

export const getAlignHorizontalWidgets = (
  align: ElementHorizontalAlign,
  widgets: EditorWidgetObjectType[],
  container: GroupPositionType
): EditorWidgetObjectType[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignHorizontalPosition(align, widget.position, container)
  }));

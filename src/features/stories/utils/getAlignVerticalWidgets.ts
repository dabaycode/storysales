import { EditorWidgetObjectType, ElementVerticalAlign, GroupPositionType } from '../types';
import { getAlignVerticalPosition } from './getAlignVerticalPosition';

export const getAlignVerticalWidgets = (
  align: ElementVerticalAlign,
  widgets: EditorWidgetObjectType[],
  container: GroupPositionType
): EditorWidgetObjectType[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignVerticalPosition(align, widget.position, container)
  }));

import { EditorWidgetObjectType, ElementVerticalAlign, GroupPositionType } from '../types';
import { getAlignVerticalPosition } from './getAlignVerticalPosition';

export const getAlignVerticalWidgets = (
  align: ElementVerticalAlign,
  widgets: EditorWidgetObjectType[],
  container: GroupPositionType
): EditorWidgetObjectType[] =>
  widgets.map((widget) => ({
    ...widget,
    editorPosition: getAlignVerticalPosition(align, widget.editorPosition, container)
  }));

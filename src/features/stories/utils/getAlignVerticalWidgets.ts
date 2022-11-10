import { ElementVerticalAlign } from '../editorSettings/components';
import { GroupPositionType, WidgetType } from '../types';
import { getAlignVerticalPosition } from './getAlignVerticalPosition';

export const getAlignVerticalWidgets = (
  align: ElementVerticalAlign,
  widgets: WidgetType[],
  container: GroupPositionType
): WidgetType[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignVerticalPosition(align, widget.position, container)
  }));

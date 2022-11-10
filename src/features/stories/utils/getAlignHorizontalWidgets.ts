import { ElementHorizontalAlign } from '../editorSettings/components';
import { GroupPositionType, WidgetType } from '../types';
import { getAlignHorizontalPosition } from './getAlignHorizontalPosition';

export const getAlignHorizontalWidgets = (
  align: ElementHorizontalAlign,
  widgets: WidgetType[],
  container: GroupPositionType
): WidgetType[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignHorizontalPosition(align, widget.position, container)
  }));

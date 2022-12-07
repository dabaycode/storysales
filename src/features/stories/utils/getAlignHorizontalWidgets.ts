import { ElementHorizontalAlign, GroupPositionType, Widget } from '../types';
import { getAlignHorizontalPosition } from './getAlignHorizontalPosition';

export const getAlignHorizontalWidgets = (
  align: ElementHorizontalAlign,
  widgets: Widget[],
  container: GroupPositionType
): Widget[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignHorizontalPosition(align, widget.position, container)
  }));

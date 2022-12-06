import { ElementVerticalAlign, GroupPositionType, Widget } from '../types';
import { getAlignVerticalPosition } from './getAlignVerticalPosition';

export const getAlignVerticalWidgets = (
  align: ElementVerticalAlign,
  widgets: Widget[],
  container: GroupPositionType
): Widget[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignVerticalPosition(align, widget.position, container)
  }));

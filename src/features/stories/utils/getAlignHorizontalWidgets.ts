import { WidgetObjectType } from '@storysdk/react';
import { ElementHorizontalAlign, GroupPositionType } from '../types';
import { getAlignHorizontalPosition } from './getAlignHorizontalPosition';

export const getAlignHorizontalWidgets = (
  align: ElementHorizontalAlign,
  widgets: WidgetObjectType[],
  container: GroupPositionType
): WidgetObjectType[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignHorizontalPosition(align, widget.position, container)
  }));

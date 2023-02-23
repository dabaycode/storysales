import { WidgetObjectType } from '@storysdk/react';
import { ElementVerticalAlign, GroupPositionType } from '../types';
import { getAlignVerticalPosition } from './getAlignVerticalPosition';

export const getAlignVerticalWidgets = (
  align: ElementVerticalAlign,
  widgets: WidgetObjectType[],
  container: GroupPositionType
): WidgetObjectType[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignVerticalPosition(align, widget.position, container)
  }));

import { WidgetObjectType } from '@storysdk/react';
import { ElementVerticalAlign, GroupPositionType, WidgetObjectTypeExtended } from '../types';
import { getAlignVerticalPosition } from './getAlignVerticalPosition';

export const getAlignVerticalWidgets = ({
  align,
  widgets,
  container,
  storyWidth,
  storyHeight
}: {
  align: ElementVerticalAlign;
  widgets: WidgetObjectType[];
  container: GroupPositionType;
  storyWidth: number;
  storyHeight: number;
}): WidgetObjectTypeExtended[] =>
  widgets.map((widget) => ({
    ...widget,
    position: getAlignVerticalPosition(
      align,
      widget.positionByResolutions[`${storyWidth}x${storyHeight}`],
      container
    )
  }));

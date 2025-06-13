import { WidgetObjectType } from '@storysdk/types';
import _ from 'lodash';

export const checkWidgetChanged = (
  prevWidget: WidgetObjectType,
  nextWidget: WidgetObjectType,
  storyWidth: number,
  storyHeight: number
) => {
  let isChanged = false;
  const prevWidgetPosition = prevWidget.positionByResolutions[`${storyWidth}x${storyHeight}`];
  const nextWidgetPosition = nextWidget.positionByResolutions[`${storyWidth}x${storyHeight}`];

  if (
    prevWidgetPosition.width !== nextWidgetPosition.width ||
    prevWidgetPosition.height !== nextWidgetPosition.height ||
    prevWidgetPosition.realWidth !== nextWidgetPosition.realWidth ||
    prevWidgetPosition.realHeight !== nextWidgetPosition.realHeight ||
    !_.isEqual(prevWidget.content, nextWidget.content)
  ) {
    isChanged = true;
  }

  return isChanged;
};

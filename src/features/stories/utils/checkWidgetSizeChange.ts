import { WidgetObjectType } from '@storysdk/types';

export const checkWidgetSizeChange = (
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
    prevWidgetPosition.height !== nextWidgetPosition.height
  ) {
    isChanged = true;
  }

  return isChanged;
};

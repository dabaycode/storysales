import { WidgetObjectType } from '@storysdk/react';

export const checkWidgetSizeChange = (
  prevWidget: WidgetObjectType,
  nextWidget: WidgetObjectType
) => {
  let isChanged = false;

  if (
    prevWidget.position.width !== nextWidget.position.width ||
    prevWidget.position.height !== nextWidget.position.height
  ) {
    isChanged = true;
  }

  return isChanged;
};

import { Widget } from '../types';

export const checkWidgetSizeChange = (prevWidget: Widget, nextWidget: Widget) => {
  let isChanged = false;

  if (
    prevWidget.position.width !== nextWidget.position.width ||
    prevWidget.position.height !== nextWidget.position.height
  ) {
    isChanged = true;
  }

  return isChanged;
};

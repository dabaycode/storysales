import { WidgetObjectType } from '@storysdk/react';
import _ from 'lodash';

export const checkWidgetChanged = (prevWidget: WidgetObjectType, nextWidget: WidgetObjectType) => {
  let isChanged = false;

  if (
    prevWidget.position.width !== nextWidget.position.width ||
    prevWidget.position.height !== nextWidget.position.height ||
    prevWidget.position.origin.width !== nextWidget.position.origin.width ||
    prevWidget.position.origin.height !== nextWidget.position.origin.height ||
    !_.isEqual(prevWidget.content, nextWidget.content)
  ) {
    isChanged = true;
  }

  return isChanged;
};

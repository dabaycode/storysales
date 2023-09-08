import _ from 'lodash';
import { EditorWidgetObjectType } from '../types';

export const checkWidgetChanged = (
  prevWidget: EditorWidgetObjectType,
  nextWidget: EditorWidgetObjectType
) => {
  let isChanged = false;

  if (
    prevWidget.position.width !== nextWidget.position.width ||
    prevWidget.position.height !== nextWidget.position.height ||
    prevWidget.position.realWidth !== nextWidget.position.realWidth ||
    prevWidget.position.realHeight !== nextWidget.position.realHeight ||
    !_.isEqual(prevWidget.content, nextWidget.content)
  ) {
    isChanged = true;
  }

  return isChanged;
};

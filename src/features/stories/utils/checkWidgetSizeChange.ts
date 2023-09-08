import { EditorWidgetObjectType } from '../types';

export const checkWidgetSizeChange = (
  prevWidget: EditorWidgetObjectType,
  nextWidget: EditorWidgetObjectType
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

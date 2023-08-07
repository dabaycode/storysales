import { EditorWidgetObjectType } from '../types';

export const checkWidgetSizeChange = (
  prevWidget: EditorWidgetObjectType,
  nextWidget: EditorWidgetObjectType
) => {
  let isChanged = false;

  if (
    prevWidget.editorPosition.width !== nextWidget.editorPosition.width ||
    prevWidget.editorPosition.height !== nextWidget.editorPosition.height
  ) {
    isChanged = true;
  }

  return isChanged;
};

import _ from 'lodash';
import { EditorWidgetObjectType } from '../types';

export const checkWidgetChanged = (
  prevWidget: EditorWidgetObjectType,
  nextWidget: EditorWidgetObjectType
) => {
  let isChanged = false;

  if (
    prevWidget.editorPosition.width !== nextWidget.editorPosition.width ||
    prevWidget.editorPosition.height !== nextWidget.editorPosition.height ||
    prevWidget.editorPosition.realWidth !== nextWidget.editorPosition.realWidth ||
    prevWidget.editorPosition.realHeight !== nextWidget.editorPosition.realHeight ||
    !_.isEqual(prevWidget.content, nextWidget.content)
  ) {
    isChanged = true;
  }

  return isChanged;
};

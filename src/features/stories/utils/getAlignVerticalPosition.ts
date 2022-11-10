import { ElementVerticalAlign } from '../editorSettings/components';
import { GroupPositionType, WidgetType } from '../types';

export const getAlignVerticalPosition = (
  align: ElementVerticalAlign,
  position: WidgetType['position'],
  container: GroupPositionType
): WidgetType['position'] => {
  let newPosition = position;

  switch (align) {
    case ElementVerticalAlign.TOP:
      newPosition = {
        ...newPosition,
        y: container.y,
        center: {
          ...newPosition.center,
          y: container.y + Math.ceil(newPosition.realHeight / 2)
        }
      };
      break;
    case ElementVerticalAlign.CENTER:
      newPosition = {
        ...newPosition,
        y: container.y + Math.ceil(container.height / 2) - Math.ceil(newPosition.realHeight / 2),
        center: {
          ...newPosition.center,
          y: container.y + Math.ceil(container.height / 2)
        }
      };
      break;
    case ElementVerticalAlign.BOTTOM:
      newPosition = {
        ...newPosition,
        y: container.y + container.height - Math.ceil(newPosition.realHeight),
        center: {
          ...newPosition.center,
          y: container.y + container.height - Math.ceil(newPosition.realHeight / 2)
        }
      };
      break;
  }

  return newPosition;
};

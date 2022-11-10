import { ElementHorizontalAlign } from '../editorSettings/components';
import { GroupPositionType, WidgetType } from '../types';

export const getAlignHorizontalPosition = (
  align: ElementHorizontalAlign,
  position: WidgetType['position'],
  container: GroupPositionType
): WidgetType['position'] => {
  let newPosition = position;

  switch (align) {
    case ElementHorizontalAlign.LEFT:
      newPosition = {
        ...newPosition,
        x: container.x,
        center: {
          ...newPosition.center,
          x: container.x + Math.ceil(newPosition.realWidth / 2)
        }
      };
      break;
    case ElementHorizontalAlign.CENTER:
      newPosition = {
        ...newPosition,
        x: container.x + Math.ceil(container.width / 2) - Math.ceil(newPosition.realWidth / 2),
        center: {
          ...newPosition.center,
          x: container.x + Math.ceil(container.width / 2)
        }
      };
      break;
    case ElementHorizontalAlign.RIGHT:
      newPosition = {
        ...newPosition,
        x: container.x + container.width - Math.ceil(newPosition.realWidth),
        center: {
          ...newPosition.center,
          x: container.x + container.width - Math.ceil(newPosition.realWidth / 2)
        }
      };
      break;
  }

  return newPosition;
};

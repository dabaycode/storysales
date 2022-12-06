import { ElementHorizontalAlign, GroupPositionType, Widget } from '../types';

export const getAlignHorizontalPosition = (
  align: ElementHorizontalAlign,
  position: Widget['position'],
  container: GroupPositionType
): Widget['position'] => {
  let newPosition = position;

  switch (align) {
    case ElementHorizontalAlign.LEFT:
      newPosition = {
        ...newPosition,
        x: container.x
      };
      break;
    case ElementHorizontalAlign.CENTER:
      newPosition = {
        ...newPosition,
        x: container.x + Math.ceil(container.width / 2) - Math.ceil(newPosition.realWidth / 2)
      };
      break;
    case ElementHorizontalAlign.RIGHT:
      newPosition = {
        ...newPosition,
        x: container.x + container.width - Math.ceil(newPosition.realWidth)
      };
      break;
  }

  return newPosition;
};

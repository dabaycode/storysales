import { REDUCE_INDEX, SCALE_INDEX } from '@features';

export const getScalableValue = (value: number, index?: number): number =>
  Math.round(value * (index || SCALE_INDEX));

export const getReducedValue = (value: number, index?: number): number =>
  Math.round(value / (index || SCALE_INDEX));

export const getIncreasedValuePosition = (position: any, index?: number) => {
  const editorPosition = { ...position };

  for (const key in editorPosition) {
    if (Object.prototype.hasOwnProperty.call(editorPosition, key)) {
      const element = editorPosition[key];
      if (typeof element === 'number' && key !== 'rotate') {
        editorPosition[key] = getScalableValue(element, index ?? REDUCE_INDEX);
      } else if (typeof element === 'string') {
        editorPosition[key] = element;
      } else if (typeof element === 'object') {
        editorPosition[key] = getIncreasedValuePosition(element);
      }
    }
  }

  return editorPosition;
};

export const getReducedValuePosition = (position: any, index?: number) => {
  const editorPosition = { ...position };

  for (const key in editorPosition) {
    if (Object.prototype.hasOwnProperty.call(editorPosition, key)) {
      const element = editorPosition[key];
      if (typeof element === 'number' && key !== 'rotate') {
        editorPosition[key] = getReducedValue(element, index ?? REDUCE_INDEX);
      } else if (typeof element === 'string') {
        editorPosition[key] = element;
      } else if (typeof element === 'object') {
        editorPosition[key] = getReducedValuePosition(element);
      }
    }
  }

  return editorPosition;
};

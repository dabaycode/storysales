const SCALE_INDEX = 2.76;
export const getScalableValue = (value: number, index?: number): number =>
  Math.round(value * (index || SCALE_INDEX));

const SCALE_INDEX = 2.76;
export const getScalableValue = (value: number): number => Math.round(value * SCALE_INDEX);

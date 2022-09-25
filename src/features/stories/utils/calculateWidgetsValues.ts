import { SCALE_INDEX } from '@features';

export const getScalableValue = (value: number, index?: number): number =>
  Math.round(value * (index || SCALE_INDEX));

export const getReducedValue = (value: number, index?: number): number =>
  Math.round(value / (index || SCALE_INDEX));

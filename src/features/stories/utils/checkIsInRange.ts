export const checkIsInRange = (value: number, compareValue: number = 0, diff: number = 2) =>
  Math.round(value) > compareValue - diff && Math.round(value) < compareValue + diff;

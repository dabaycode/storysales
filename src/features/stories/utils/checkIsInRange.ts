export const checkIsInRange = (value: number, compareValue: number = 0, diff: number = 2) =>
  value > compareValue - diff && value < compareValue + diff;

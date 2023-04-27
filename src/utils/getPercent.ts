export const getPercent = (value: number, total: number) => {
  if (!Number.isNaN(value) && !Number.isNaN(total)) {
    return Math.round((value / total) * 100);
  }

  return undefined;
};

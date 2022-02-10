export const getDaysOfNextMonth = (firstDayNextMonth: any) => {
  let countDays = 8 - firstDayNextMonth.weekday;

  if (firstDayNextMonth.weekday === 1) {
    countDays = 0;
  }

  return Array.from(Array(countDays).keys());
};

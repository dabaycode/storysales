export const getAllDaysInMonth = (getDate: Date) => {
  const getMonth = getDate.getMonth();
  const year = getDate.getFullYear();
  const date = new Date(year, getMonth, 1);
  const allDaysInMonth = [];
  while (date.getMonth() === getMonth) {
    const newDate = new Date(date);
    // newDate.setHours(0);
    // newDate.setMinutes(0);
    allDaysInMonth.push(newDate);
    date.setDate(date.getDate() + 1);
  }
  return allDaysInMonth;
};

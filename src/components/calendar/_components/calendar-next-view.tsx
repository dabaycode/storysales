import React from 'react';
import classNames from 'classnames/bind';
import '../calendar.scss';

const cn = classNames;
const CLASS_NAME = 'Calendar';

type PropsType = {
  dateInMonth: Array<Date>
}

export const NextDaysInMonthLast = ({ dateInMonth }: PropsType) => {
  const firstDayNextMonth = new Date(
    dateInMonth[0].getFullYear(),
    dateInMonth[0].getMonth() + 1,
    1,
  );
  let countDays;
  if (firstDayNextMonth.getDay() === 0) {
    countDays = 1;
  } else if (firstDayNextMonth.getDay() === 1) {
    countDays = 0;
  } else {
    countDays = 8 - firstDayNextMonth.getDay();
  }

  const firstDayOnWeek = Array.from(Array(countDays).keys());

  return (
    <>
      {firstDayOnWeek.map((el, index) => (
        <button
          key={`e${index}`}
          className={cn(`${CLASS_NAME}__days-day-empty`)}
          type="button"
        >
          {firstDayNextMonth.getDate() + index}
        </button>
      ))}
    </>
  );
};

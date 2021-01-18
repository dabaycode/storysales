import React from 'react';
import classNames from 'classnames/bind';
import '../calendar.module.scss';

const cn = classNames;
const CLASS_NAME = 'Calendar';

export const PrevDaysInMonth = ({ dateInMonth }) => {
  const firstDayOnWeek = Array.from({
    length: dateInMonth[0].getDay() === 0 ? 6 : dateInMonth[0].getDay() - 1,
  });

  const lastDayPrevMonth = new Date(
    dateInMonth[0].getFullYear(),
    dateInMonth[0].getMonth(),
    0,
  );

  return (
    <>
      {firstDayOnWeek.map((el, index) => (
        <button
          key={`e${index}`}
          className={cn(`${CLASS_NAME}__days-day-empty`)}
          type="button"
        >
          {lastDayPrevMonth.getDate() - (firstDayOnWeek.length - index - 1)}
        </button>
      ))}
    </>
  );
};

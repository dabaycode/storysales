import React, { FC, useCallback, useMemo, useState } from 'react';
import classNames from 'classnames/bind';
import { Months, WeekDays } from './types';
import { CalendarDayView } from './_components/calendar-day-view';
import { PrevDaysInMonth } from './_components/calendar-prev-view';
import { NextDaysInMonthLast } from './_components/calendar-next-view';
import './calendar.scss';
import IconArrow from 'components/icon/icons/icon-arrow';

const CLASS_NAME = 'Calendar';
const cn = classNames;

export const Calendar = ({
  disabled,
  id,
  onClick,
  openUp,
  value,
}) => {
  const [getDate, setDate] = useState(new Date(value));
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const month = useMemo(
    () => `${Months[getDate.getMonth()]} ${getDate.getFullYear()}`,
    [getDate],
  );

  const handlePrevMonth = useCallback(() => {
    const prevMont = getDate.setMonth(getDate.getMonth() - 1);
    setDate(new Date(prevMont));
  }, [getDate]);

  const handleNextMonth = useCallback(() => {
    const nextMont = getDate.setMonth(getDate.getMonth() + 1);
    setDate(new Date(nextMont));
  }, [getDate]);

  const dayInMonths = useCallback((getMonth: number, year: number) => {
    const date = new Date(year, getMonth, 1);
    const allDaysInMonth = [];
    while (date.getMonth() === getMonth) {
      allDaysInMonth.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return allDaysInMonth;
  }, []);

  const allDaysInMonth = dayInMonths(getDate.getMonth(), getDate.getFullYear());

  return (
    <div
      className={cn(CLASS_NAME, {
        [`${CLASS_NAME}--toup`]: openUp,
      })}
      id={id}
    >
      <div className={cn(`${CLASS_NAME}__month`)}>
        <button
          className={cn(`${CLASS_NAME}__month-icon`)}
          onClick={handlePrevMonth}
          type="button"
        >

          <IconArrow />
        </button>

        <span className={cn(`${CLASS_NAME}__month-name`)}>
          {month}
        </span>

        <button
          className={cn(`${CLASS_NAME}__month-icon`)}
          onClick={handleNextMonth}
          type="button"
        >
          <IconArrow isRight />
        </button>
      </div>

      <div className={cn(`${CLASS_NAME}__week`)}>
        {WeekDays.map((dayName, key) => (
          <span
            key={`w${key}`}
            className={cn(`${CLASS_NAME}__week-name`, {
              [`${CLASS_NAME}__week-name-end`]: key >= 5,
            })}
          >
            {dayName}
          </span>
        ))}
      </div>

      <div className={cn(`${CLASS_NAME}__days`)}>
        <PrevDaysInMonth dateInMonth={allDaysInMonth} />
        {allDaysInMonth.map((day, index) => (
          <CalendarDayView
            key={index}
            day={day}
            disabled={disabled}
            index={index}
            length={allDaysInMonth.length}
            onClick={onClick}
            value={value}
          />
        ))}
        <NextDaysInMonthLast dateInMonth={allDaysInMonth} />
      </div>
    </div>
  );
};

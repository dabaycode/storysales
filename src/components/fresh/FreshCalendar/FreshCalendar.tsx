import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import classNames from 'classnames/bind';
import { DateTime } from 'luxon';
import { FreshInput } from '@components/fresh';
import { getWeekDays, getMonthName, getAllDaysInMonth, getDaysOfNextMonth } from './_utils';
import { FreshCalendarHeader } from './_components/FreshCalendarHeader';
import { FreshCalendarTime } from './_components/FreshCalendarTime';
import { FreshCalendarTimeType } from './_types';
import { FreshCalendarDayView } from './_components/FreshCalendarDayView';
import './FreshCalendar.scss';

const CLASS_NAME = 'FreshCalendar';
const cn = classNames;

type PropsType = {
  lang?: any;
  disabled?: boolean;
  id: string;
  onChange: any;
  value: any;
  withTime?: boolean;
  type: 'single' | 'range';
};

export const FreshCalendar = memo(
  ({ disabled = false, id, lang = 'en', onChange, value, withTime = false, type }: PropsType) => {
    const nowDateTime = useMemo(() => new Date(), []);
    nowDateTime.setHours(0, 0, 0, 0);

    const now = useMemo(() => {
      if (type === 'single') {
        return value || nowDateTime;
      }

      return value.from || nowDateTime;
    }, [value, nowDateTime, type]);

    const [getDate, setDate] = useState(now);

    const [time, setTime] = useState({
      hours: value ? DateTime.fromJSDate(value).toFormat('HH') : '00',
      minutes: value ? DateTime.fromJSDate(value).toFormat('mm') : '00'
    });

    const month: string = useMemo(
      () => `${getMonthName(lang, getDate.getMonth())} ${getDate.getFullYear()}`,
      [lang, getDate]
    );

    const weekDays = useMemo(() => getWeekDays(lang), [lang]);

    const allDaysInMonth = useMemo(() => getAllDaysInMonth(getDate), [getDate]);

    const prevfirstDayOnWeek = new Array(
      allDaysInMonth[0] && allDaysInMonth[0].getDay() === 0 ? 6 : allDaysInMonth[0].getDay() - 1
    )
      .fill(1)
      .map((item, index) => item + index);

    const prevlastDayPrevMonth = new Date(
      allDaysInMonth[0].getFullYear(),
      allDaysInMonth[0].getMonth(),
      0
    );

    const firstWeelOfnextMonth = useMemo(
      () =>
        getDaysOfNextMonth(
          new Date(allDaysInMonth[0].getFullYear(), allDaysInMonth[0].getMonth() + 1, 1)
        ),
      [allDaysInMonth]
    );

    const handlePrevMonth = useCallback(() => {
      const prevMont = getDate.setMonth(getDate.getMonth() - 1);
      setDate(new Date(prevMont));
    }, [getDate]);

    const handleNextMonth = useCallback(() => {
      const nextMont = getDate.setMonth(getDate.getMonth() + 1);
      setDate(new Date(nextMont));
    }, [getDate]);

    const handleChangeTime = (params: any) => {
      let isValid = false;

      switch (params.fieldName) {
        case 'hours':
          if ((params.value && params.value.match(/^([0-1]?[0-9]|2[0-3])$/)) || !params.value) {
            isValid = true;
          }
          break;
        case 'minutes':
          if ((params.value && params.value.match(/^([0-5]?[0-9])$/)) || !params.value) {
            isValid = true;
          }
          break;
      }

      if (isValid) {
        setTime((prevState) => ({ ...prevState, [params.fieldName]: params.value }));
      }
    };

    useEffect(() => {
      if (value && type === 'single') {
        const newDate = new Date(value);
        newDate.setMinutes(+time.minutes);
        newDate.setHours(+time.hours);
        onChange({ value: newDate });
      }

      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [time]);

    return (
      <div
        className={cn(CLASS_NAME, {
          [`${CLASS_NAME}--withTime`]: withTime
        })}
        id={id}
      >
        <div
          className={cn(`${CLASS_NAME}__month`, {
            [`${CLASS_NAME}__month--withTime`]: withTime
          })}
        >
          <FreshCalendarHeader
            month={month}
            onNextMonth={handleNextMonth}
            onPrevMonth={handlePrevMonth}
          />
          <div
            className={cn(`${CLASS_NAME}__content`, {
              [`${CLASS_NAME}__content_withTime`]: withTime && value
            })}
          >
            <div className={cn(`${CLASS_NAME}__week`)}>
              {weekDays.map((dayName, key) => (
                <span
                  className={cn(`${CLASS_NAME}__week-name`, {
                    [`${CLASS_NAME}__week-name-end`]: key >= 5
                  })}
                  key={`w${dayName}`}
                >
                  {dayName}
                </span>
              ))}
            </div>
            <div className={cn(`${CLASS_NAME}__days`)}>
              {prevfirstDayOnWeek.map((el, index) => (
                <button className={cn(`${CLASS_NAME}__day-empty`)} key={el} type="button">
                  {prevlastDayPrevMonth.getDate() - (prevfirstDayOnWeek.length - index - 1)}
                </button>
              ))}
              {allDaysInMonth.map((day, index) => (
                <FreshCalendarDayView
                  day={day}
                  disabled={disabled}
                  index={index}
                  key={String(day)}
                  length={allDaysInMonth.length}
                  type={type}
                  value={value}
                  onClick={onChange}
                />
              ))}
              {firstWeelOfnextMonth.map((el, index) => (
                <button className={cn(`${CLASS_NAME}__day-empty`)} key={el} type="button">
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {withTime && value && (
          <div className={cn(`${CLASS_NAME}__timeContainer`)}>
            <FreshInput
              className={`${CLASS_NAME}__timeInput`}
              fieldName="hours"
              type="text"
              value={time.hours}
              onChange={handleChangeTime}
            />
            <span className={cn(`${CLASS_NAME}__timeContainerDots`)}>:</span>
            <FreshInput
              className={`${CLASS_NAME}__timeInput`}
              fieldName="minutes"
              type="text"
              value={time.minutes}
              onChange={handleChangeTime}
            />
          </div>
        )}
      </div>
    );
  }
);

import React, { useCallback, useMemo, useState } from 'react'
import classNames from 'classnames/bind'
import { Months, WeekDays } from './types'
import { CalendarDayView } from './_components/calendar-day-view'
import './calendar.scss'
import { getAllDaysInMonth } from './_utils/all-days-in-month'
import { CalendarHeader } from './_components/calendar-header'

const CLASS_NAME = 'Calendar'
const cn = classNames

type PropsType = {
  disabled: any
  id: any
  onClick: any
  openUp: any
  value: any
}

export const Calendar = ({
  disabled,
  id,
  onClick,
  openUp,
  value,
}: PropsType) => {
  const [getDate, setDate] = useState(new Date(value))
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  const month: string = useMemo(
    () => `${Months[getDate.getMonth()]} ${getDate.getFullYear()}`,
    [getDate],
  )

  const handlePrevMonth = useCallback(() => {
    const prevMont = getDate.setMonth(getDate.getMonth() - 1)
    setDate(new Date(prevMont))
  }, [getDate])

  const handleNextMonth = useCallback(() => {
    const nextMont = getDate.setMonth(getDate.getMonth() + 1)
    setDate(new Date(nextMont))
  }, [getDate])

  const allDaysInMonth = useMemo(() => getAllDaysInMonth(getDate), [getDate])

  const prevfirstDayOnWeek = Array.from({
    length:
      allDaysInMonth[0] && allDaysInMonth[0].getDay() === 0
        ? 6
        : allDaysInMonth[0].getDay() - 1,
  })

  const prevlastDayPrevMonth = new Date(
    allDaysInMonth[0].getFullYear(),
    allDaysInMonth[0].getMonth(),
    0,
  )

  const nextfirstDayNextMonth = new Date(
    allDaysInMonth[0].getFullYear(),
    allDaysInMonth[0].getMonth() + 1,
    1,
  )

  let countDays
  if (nextfirstDayNextMonth.getDay() === 0) {
    countDays = 1
  } else if (nextfirstDayNextMonth.getDay() === 1) {
    countDays = 0
  } else {
    countDays = 8 - nextfirstDayNextMonth.getDay()
  }

  const nextfirstDayOnWeek = Array.from(Array(countDays).keys())

  return (
    <div
      className={cn(CLASS_NAME, {
        [`${CLASS_NAME}--toup`]: openUp,
      })}
      id={id}
    >
      <CalendarHeader
        month={month}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
      />

      <div className={cn(`${CLASS_NAME}__week`)}>
        {WeekDays.map((dayName, key) => (
          <span
            key={`w${dayName}`}
            className={cn(`${CLASS_NAME}__week-name`, {
              [`${CLASS_NAME}__week-name-end`]: key >= 5,
            })}
          >
            {dayName}
          </span>
        ))}
      </div>

      <div className={cn(`${CLASS_NAME}__days`)}>
        {prevfirstDayOnWeek.map((el, index) => (
          <button className={cn(`${CLASS_NAME}__days-day-empty`)} type="button">
            {prevlastDayPrevMonth.getDate() -
              (prevfirstDayOnWeek.length - index - 1)}
          </button>
        ))}
        {allDaysInMonth.map((day, index) => (
          <CalendarDayView
            key={day}
            day={day}
            disabled={disabled}
            index={index}
            length={allDaysInMonth.length}
            onClick={onClick}
            value={value}
          />
        ))}
        {nextfirstDayOnWeek.map((el, index) => (
          <button className={cn(`${CLASS_NAME}__days-day-empty`)} type="button">
            {nextfirstDayNextMonth.getDate() + index}
          </button>
        ))}
      </div>
    </div>
  )
}

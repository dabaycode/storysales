import React, { memo, SyntheticEvent, useCallback, useMemo } from 'react';
import classNames from 'classnames/bind';
import { DateTime } from 'luxon';
import { getLocale } from '../../_utils/getLocale';
import './FreshCalendarDayView.scss';

const cn = classNames;
const CLASS_NAME = 'FreshCalendarDayView';

type PropsType = {
  day: Date;
  disabled: boolean;
  onClick: any;
  index: number;
  length: number;
  value: any;
  type: 'single' | 'range';
};

export const FreshCalendarDayView = memo(
  ({ day, disabled, onClick, index, length, value, type }: PropsType) => {
    const isNow = useMemo(() => day.getTime() === new Date().getTime(), [day]);

    const handleSelect = useCallback(
      (event: SyntheticEvent<HTMLButtonElement>) => {
        onClick({ event, value: day });
      },
      [day, onClick]
    );

    return (
      <button
        className={cn(`${CLASS_NAME}`, {
          [`${CLASS_NAME}_now`]: isNow,
          [`${CLASS_NAME}_first`]:
            (type === 'single' &&
              DateTime.fromJSDate(value).toISODate() === DateTime.fromJSDate(day).toISODate()) ||
            (type === 'range' && `${value.from}` === `${day}`),
          [`${CLASS_NAME}_last`]: type === 'range' && `${value.to}` === `${day}`,
          [`${CLASS_NAME}_select`]: type === 'range' && value.from <= day && value.to >= day
        })}
        disabled={disabled}
        type="button"
        value={`${day}`}
        onClick={handleSelect}
      >
        {day.getDate()}
      </button>
    );
  }
);

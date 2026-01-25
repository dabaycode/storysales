import React, { memo, useCallback, useMemo } from 'react';
import classNames from 'classnames';
import './FreshCalendarTime.scss';
import { FreshCalendarTimeType } from '../../_types';
import { getTimeOptions } from '../../_utils/getTimeOptions';
import { FreshCalendarTimeSelect } from './FreshCalendarTimeSelect';

const CLASS_NAME = 'FreshCalendarTime';
const cn = classNames;

type PropsType = {
  minutes: number;
  hours: number;
  onChange: (params: FreshCalendarTimeType) => void;
};

export const FreshCalendarTime = memo(({ minutes, hours, onChange }: PropsType) => {
  const hoursOptions = useMemo(() => getTimeOptions(24), []);
  const minutesOptions = useMemo(() => getTimeOptions(60), []);

  const handleChangeHours = useCallback(
    (selected: number) => {
      onChange({ minutes, hours: selected });
    },
    [minutes, onChange]
  );

  const handleChangeMinutes = useCallback(
    (selected: number) => {
      onChange({ hours, minutes: selected });
    },
    [hours, onChange]
  );

  const time = useMemo(() => {
    const visibleHours = `${hours < 10 ? `0${hours}` : hours}`;
    const visibleMinutes = `${minutes < 10 ? `0${minutes}` : minutes}`;
    return `${visibleHours} : ${visibleMinutes}`;
  }, [hours, minutes]);

  return (
    <div className={cn(`${CLASS_NAME}`)}>
      <div className={cn(`${CLASS_NAME}__selected-time`)}>{time}</div>
      <div className={cn(`${CLASS_NAME}__selects`)}>
        <FreshCalendarTimeSelect options={hoursOptions} value={hours} onClick={handleChangeHours} />
        <FreshCalendarTimeSelect
          options={minutesOptions}
          value={minutes}
          onClick={handleChangeMinutes}
        />
      </div>
    </div>
  );
});

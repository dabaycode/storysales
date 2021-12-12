import React, { useRef } from 'react';
import classNames from 'classnames/bind';
import './FreshCalendarTimeSelect.scss';
import { FreshCalendarTimeSelectOption } from './FreshCalendarTimeSelectOption';

const CLASS_NAME = 'FreshCalendarTimeSelect';
const cn = classNames;

type PropsType = {
  options: Array<any>;
  value: number;
  onClick: (params: number) => void;
};

export const FreshCalendarTimeSelect = ({ options, value, onClick }: PropsType) => {
  const refLink = useRef(null);

  return (
    <div className={cn(`${CLASS_NAME}`)}>
      {options.map(({ id, label }: any, index) => (
        <FreshCalendarTimeSelectOption
          id={id}
          index={index}
          isSelected={Boolean(value === id)}
          key={id}
          label={label}
          refLink={refLink}
          onClick={onClick}
        />
      ))}
    </div>
  );
};

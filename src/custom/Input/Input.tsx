import React, { useCallback } from 'react';
import cn from 'classnames';

import './Input.scss';

const CLASS_NAME = 'Input';

type PropsType = {
  id?: string;
  label?: string;
  fieldName: string;
  className?: string;
  value?: string;
  isReadOnly?: boolean;
  icon?: any;
  onChange: (params: any) => void;
  [key: string]: any;
};

export const Input = ({
  id,
  label,
  fieldName,
  className = '',
  value = '',
  isReadOnly = false,
  icon: Icon,
  onChange
}: PropsType) => {
  const handleChange = useCallback(
    (event) => {
      if (!isReadOnly && onChange) {
        onChange({ fieldName, value: event.target.value });
      }
    },
    [isReadOnly, fieldName, onChange]
  );

  return (
    <div className={cn(`${CLASS_NAME}__wrapper`)}>
      {Boolean(label) && <label htmlFor={id}>{label}</label>}
      <div className={`${CLASS_NAME}__icon`}>{Icon && <Icon />}</div>
      <input
        className={cn(`${CLASS_NAME}`, className)}
        id={id}
        type="text"
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

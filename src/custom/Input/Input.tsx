import React, { useCallback } from 'react';
import cn from 'classnames';

import './Input.scss';

const CLASS_NAME = 'Input';

type PropsType = {
  id?: string;
  // label?: string;
  fieldName: string;
  className?: string;
  placeholder?: string;
  value?: string | number;
  isReadOnly?: boolean;
  leftIcon?: any;
  rightIcon?: any;
  onChange: (params: any) => void;
  [key: string]: any;
  type?: string;
};

export const Input = ({
  id,
  // label,
  fieldName,
  className = '',
  placeholder = '',
  value,
  isReadOnly = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  onChange,
  type
}: PropsType) => {
  const handleChange = useCallback(
    (event) => {
      console.log(type === 'number' ? parseInt(event.target.value, 10) : event.target.value);
      if (!isReadOnly && onChange) {
        onChange({
          fieldName,
          value: type === 'number' ? parseInt(event.target.value, 10) : event.target.value
        });
      }
    },
    [isReadOnly, onChange, fieldName, type]
  );

  return (
    <div className={cn(`${CLASS_NAME}__wrapper`, className)}>
      {/* {Boolean(label) && <label htmlFor={id}>{label}</label>} */}
      {LeftIcon && (
        <LeftIcon
          className={cn(`${CLASS_NAME}__icon`, {
            [`${CLASS_NAME}__icon--withLeftIcon`]: LeftIcon
          })}
        />
      )}
      <input
        className={cn(`${CLASS_NAME}`, {
          [`${CLASS_NAME}--withLeftIcon`]: LeftIcon,
          [`${CLASS_NAME}--withRightIcon`]: RightIcon
        })}
        id={id}
        placeholder={placeholder}
        type={type || 'text'}
        value={value}
        onChange={handleChange}
      />
      {RightIcon && (
        <RightIcon
          className={cn(`${CLASS_NAME}__icon`, {
            [`${CLASS_NAME}__icon--withRightIcon`]: RightIcon
          })}
        />
      )}
    </div>
  );
};

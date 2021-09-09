import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import './Input.scss';

const CLASS_NAME = 'EInput';

type PropsType = {
  fieldName?: string;
  className?: {
    input: string;
    wrapper: string;
  };
  isReadOnly?: boolean;
  isDisabled?: boolean;
  invalid?: boolean;
  onChange?: (params: any) => void;
  onClick?: (params: any) => void;
  placeholder?: string;
  value?: any;
  inputProps?: {
    [key: string]: any;
  };
};

export const Input = memo(
  ({
    fieldName = '',
    isReadOnly,
    isDisabled = false,
    onChange = () => {},
    onClick = () => {},
    inputProps
  }: PropsType) => {
    const handleClick = useCallback(
      (event) => {
        if (isReadOnly) {
          onClick({ fieldName, value: event.target.value, event });
        }
      },
      [isReadOnly, fieldName, onClick]
    );
    const handleChange = useCallback(
      (event) => {
        if (!isReadOnly) {
          onChange({ fieldName, value: event.target.value, event });
        }
      },
      [isReadOnly, fieldName, onChange]
    );

    return (
      <div className={cn(`${CLASS_NAME}__wrapper`)}>
        <input
          className={cn(CLASS_NAME)}
          disabled={isDisabled}
          type="text"
          onChange={handleChange}
          onClick={handleClick}
          {...inputProps}
        />
      </div>
    );
  }
);

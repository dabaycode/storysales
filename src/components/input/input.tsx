import React, { useState, forwardRef, useCallback } from 'react';
import classNames from 'classnames';
import { Input as InputComponent } from 'reactstrap';
import Icon from 'components/icon/icon';
import './input.scss';
import { InputType } from 'reactstrap/lib/Input';

export const colors = {
  BLACK: 'black',
  BLUE: 'blue',
  WHITE: 'white'
};

type PropsType = {
  className?: string;
  color?: string;
  disabled?: boolean;
  iconAction?: any;
  iconActive?: boolean;
  iconClassName?: string;
  iconName?: string;
  iconPosition?: string;
  iconText?: string;
  inputClassName?: string;
  invalid?: boolean;
  onClick?: () => void;
  placeholder?: string;
  required?: boolean;
  size?: string;
  text?: string;
  type?: InputType;
  value?: any;
  [key: string]: any;
};

export const Input = forwardRef(
  (
    {
      className = '',
      color = colors.BLACK,
      disabled = false,
      iconAction = null,
      iconActive = false,
      iconClassName = '',
      iconName = '',
      iconPosition = 'left',
      iconText = '',
      inputClassName = '',
      invalid = false,
      size = 'md',
      type = 'text',
      ...props
    }: PropsType,
    ref: any
  ) => {
    const [focus, setFocus] = useState(false);
    const hasIcon = !!iconName;
    const hasIconText = !!iconText;
    const hasIconClassName = !!iconClassName;
    const valid = !invalid;
    const isTextarea = type === 'textarea';

    const containerClasses = classNames('input-container position-relative', className, {
      'has-icon': hasIcon,
      'is-textarea': isTextarea,
      'input-icon-left': hasIcon && iconPosition === 'left',
      'input-icon-right': hasIcon && iconPosition === 'right',
      'input-md': size === 'md',
      'opacity-50': disabled
    });

    const inputClasses = classNames('input-input placeholder-opacity-50', inputClassName, {
      'text-sm': size === 'md',
      'bg-black': color === colors.BLACK,
      'bg-blue': color === colors.BLUE,
      'bg-white': color === colors.WHITE,
      'placeholder-white text-white': [colors.BLACK].includes(color),
      'placeholder-black text-gray-975': [colors.BLUE, colors.WHITE].includes(color),
      'border-black': valid && color === colors.BLACK,
      'border-blue': valid && color === colors.BLUE,
      'border-white': valid && color === colors.WHITE,
      'border-danger': invalid,
      'border-primary': focus
    });

    const iconWrapperClasses =
      'input-icon-wrapper d-flex align-items-center justify-content-center';

    const iconClasses = classNames('input-icon', iconClassName, {
      'text-white text-opacity-50':
        !hasIconClassName && !iconActive && [colors.BLACK].includes(color),
      'text-black text-opacity-50':
        !hasIconClassName && !iconActive && [colors.BLUE, colors.WHITE].includes(color),
      'text-primary text-opacity-50': !hasIconClassName && iconActive
    });

    const iconTextClasses = classNames(
      'input-icon-text text-sm font-weight-bold ml-0_375 mr-0_75',
      iconClassName,
      {
        'text-white text-opacity-50':
          !hasIconClassName && !iconActive && [colors.BLACK].includes(color),
        'text-black text-opacity-50':
          !hasIconClassName && !iconActive && [colors.BLUE, colors.WHITE].includes(color),
        'text-primary text-opacity-50': !hasIconClassName && iconActive
      }
    );

    const handleBlur = useCallback(() => setFocus(false), []);
    const handleFocus = useCallback(() => setFocus(true), []);

    return (
      <div className={containerClasses}>
        <InputComponent
          ref={ref}
          {...props}
          autofocus={focus}
          className={inputClasses}
          disabled={disabled}
          onBlur={handleBlur}
          onFocus={handleFocus}
          type={type}
        />
        {hasIcon && iconAction && (
          <span
            className={iconWrapperClasses}
            onClick={iconAction}
            onKeyDown={iconAction}
            role="button"
            tabIndex={0}
          >
            <Icon className={iconClasses} name={iconName} />
            {hasIconText && <span className={iconTextClasses}>{iconText}</span>}
          </span>
        )}
        {hasIcon && !iconAction && (
          <span className={iconWrapperClasses}>
            <Icon className={iconClasses} name={iconName} />
            {hasIconText && <span className={iconTextClasses}>{iconText}</span>}
          </span>
        )}
      </div>
    );
  }
);

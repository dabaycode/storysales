import React, { useState, forwardRef } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Input } from 'reactstrap';
import Icon from 'components/icon/icon';
import './input.scss';

export const colors = {
  BLACK: 'black',
  BLUE: 'blue',
  WHITE: 'white',
}

const InputComponent = forwardRef(({ className, inputClassName, iconName, iconPosition, iconText, iconClassName, iconAction, iconActive, size, color, invalid, type, disabled, ...props }, ref) => {
  const [focus, setFocus] = useState(false);
  const hasIcon = !!iconName;
  const hasIconText = !!iconText;
  const hasIconClassName = !!iconClassName;
  const valid = !invalid;
  const isTextarea = type === 'textarea'

  const containerClasses = classNames('input-container position-relative', className, {
    'has-icon': hasIcon,
    'is-textarea': isTextarea,
    'input-icon-left': hasIcon && iconPosition === 'left',
    'input-icon-right': hasIcon && iconPosition === 'right',
    'input-md': size === 'md',
    'opacity-50': disabled,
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
    'border-primary': focus,
  });

  const iconWrapperClasses = 'input-icon-wrapper d-flex align-items-center justify-content-center';

  const iconClasses = classNames('input-icon', iconClassName, {
    'text-white text-opacity-50': !hasIconClassName && !iconActive && [colors.BLACK].includes(color),
    'text-black text-opacity-50': !hasIconClassName && !iconActive && [colors.BLUE, colors.WHITE].includes(color),
    'text-primary text-opacity-50': !hasIconClassName && iconActive,
  });

  const iconTextClasses = classNames('input-icon-text text-sm font-weight-bold ml-0_375 mr-0_75', iconClassName, {
    'text-white text-opacity-50': !hasIconClassName && !iconActive && [colors.BLACK].includes(color),
    'text-black text-opacity-50': !hasIconClassName && !iconActive && [colors.BLUE, colors.WHITE].includes(color),
    'text-primary text-opacity-50': !hasIconClassName && iconActive,
  });

  return (
    <div className={containerClasses}>
      <Input
        ref={ref}
        className={inputClasses}
        {...props}
        autofocus={focus}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        disabled={disabled}
        type={type}
      />
      {hasIcon && iconAction && (
        <span className={iconWrapperClasses} onClick={iconAction} onKeyDown={iconAction} role="button" tabIndex={0}>
          <Icon className={iconClasses} name={iconName} />
          {hasIconText && (
            <span className={iconTextClasses}>{iconText}</span>
          )}
        </span>
      )}
      {hasIcon && !iconAction && (
        <span className={iconWrapperClasses}>
          <Icon className={iconClasses} name={iconName} />
          {hasIconText && (
            <span className={iconTextClasses}>{iconText}</span>
          )}
        </span>
      )}
    </div>
  );
});

InputComponent.propTypes = {
  iconName: PropTypes.string,
  iconText: PropTypes.string,
  inputClassName: PropTypes.string,
  iconPosition: PropTypes.string,
  iconClassName: PropTypes.string,
  iconAction: PropTypes.func,
  iconActive: PropTypes.bool,
  size: PropTypes.string,
  color: PropTypes.string,
  invalid: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  type: PropTypes.string,
};

InputComponent.defaultProps = {
  iconName: '',
  type: 'text',
  iconText: '',
  inputClassName: '',
  iconPosition: 'left',
  iconClassName: '',
  iconAction: null,
  iconActive: false,
  size: 'md',
  color: colors.BLACK,
  invalid: false,
  disabled: false,
  className: '',
};

export default InputComponent;

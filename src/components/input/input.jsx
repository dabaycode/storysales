import React, { useState } from 'react';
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

const InputComponent = ({ className, iconName, iconPosition, iconClassName, iconAction, iconActive, size, color, invalid, ...props }) => {
  const [focus, setFocus] = useState(false);
  const hasIcon = !!iconName;
  const hasIconClassName = !!iconClassName;
  const valid = !invalid;
  const iconRole = !!iconAction && 'button';
  const iconTabIndex = !!iconAction && '0';

  const containerClasses = classNames('input-container position-relative', className, {
    'has-icon': hasIcon,
    'input-icon-left': hasIcon && iconPosition === 'left',
    'input-icon-right': hasIcon && iconPosition === 'right',
    'input-md': size === 'md',
  });

  const inputClasses = classNames('input-input placeholder-opacity-50', {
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

  return (
    <div className={containerClasses}>
      <Input
        className={inputClasses}
        {...props}
        autofocus={focus}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
      />
      {hasIcon && iconAction && (
        <span className={iconWrapperClasses} onClick={iconAction} onKeyDown={iconAction} role="button" tabIndex={0}>
          <Icon className={iconClasses} name={iconName} />
        </span>
      )}
      {hasIcon && !iconAction && (
        <span className={iconWrapperClasses}>
          <Icon className={iconClasses} name={iconName} />
        </span>
      )}
    </div>
  );
};

InputComponent.propTypes = {
  iconName: PropTypes.string,
  iconPosition: PropTypes.string,
  iconClassName: PropTypes.string,
  iconAction: PropTypes.func,
  iconActive: PropTypes.bool,
  size: PropTypes.string,
  color: PropTypes.string,
  invalid: PropTypes.bool,
  className: PropTypes.string,
};

InputComponent.defaultProps = {
  iconName: '',
  iconPosition: 'left',
  iconClassName: '',
  iconAction: null,
  iconActive: false,
  size: 'md',
  color: colors.BLACK,
  invalid: false,
  className: '',
};

export default InputComponent;

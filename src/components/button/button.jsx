import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Button } from 'reactstrap';
import Icon from 'components/icon/icon';
import './button.scss';

const ButtonComponent = ({ className, text, iconName, iconClassName, size, onlyIcon, ...props }) => {
  const hasIcon = !!iconName;
  const hasText = !!text;
  const validOnlyIcon = hasIcon && (onlyIcon || !hasText);
  const validWithIcon = hasIcon && hasText && !onlyIcon

  const buttonClasses = classNames('text-truncate d-inline-flex align-items-center justify-content-center position-relative flex-nowrap', {
    'btn-with-icon': validWithIcon,
    'btn-only-icon flex-shrink-0': validOnlyIcon,
    'btn-md': size === 'md',
    'btn-sm': size === 'sm',
    'btn-xs': size === 'xs',
  }, className)

  const iconWrapperClasses = 'btn-icon-wrapper d-flex align-items-center justify-content-center'

  const iconClasses = classNames('btn-icon', iconClassName)

  const textClasses = classNames('text-truncate btn-text', {
    'text-md': size === 'md',
    'text-sm': size === 'sm',
    'text-xs': size === 'xs',
    'sr-only': validOnlyIcon,
  })

  return (
    <Button className={buttonClasses} {...props}>
      {hasIcon && (
        <span className={iconWrapperClasses}>
          <Icon className={iconClasses} name={iconName} />
        </span>
      )}
      {hasText && (
        <span className={textClasses}>{text}</span>
      )}
    </Button>
  );
};

ButtonComponent.propTypes = {
  text: PropTypes.string,
  iconName: PropTypes.string,
  iconClassName: PropTypes.string,
  size: PropTypes.string,
  onlyIcon: PropTypes.bool,
  className: PropTypes.string,
};

ButtonComponent.defaultProps = {
  text: '',
  iconName: '',
  iconClassName: '',
  size: 'md',
  onlyIcon: false,
  className: '',
};

export default ButtonComponent;

import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { DropdownItem } from 'reactstrap';
import Icon from 'components/icon/icon';

const DropdownItemComponent = ({ className, iconName, iconClassName, text, warning, ...props }) => {
  const hasIcon = !!iconName;

  const dropdownItemClass = classNames('text-sm py-0_625 pr-0_625', className, {
    'pl-0': hasIcon,
    'text-primary': warning,
  });

  const dropdownItemIconClass = classNames('w-1_125 mx-0_625', iconClassName);

  return (
    <DropdownItem className={dropdownItemClass} {...props}>
      {hasIcon && (
        <Icon className={dropdownItemIconClass} name={iconName} />
      )}
      {text}
    </DropdownItem>
  );
};

DropdownItemComponent.propTypes = {
  className: PropTypes.string,
  iconName: PropTypes.string,
  iconClassName: PropTypes.string,
  text: PropTypes.string,
  warning: PropTypes.bool,
};

DropdownItemComponent.defaultProps = {
  className: '',
  iconName: '',
  iconClassName: '',
  text: '',
  warning: false,
};

export default DropdownItemComponent;

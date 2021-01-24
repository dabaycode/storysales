import React from 'react';
import classNames from 'classnames';
import { DropdownItem as DropdownItemComponent } from 'reactstrap';
import Icon from 'components/icon/icon';

type PropTypes = {
  className?: string;
  iconName?: string;
  iconClassName?: string;
  text?: string;
  warning?: boolean;
  onClick?: () => void;
  onKeyDown?: () => void;
};

export const DropdownItem = ({
  className = '',
  iconName = '',
  iconClassName = '',
  text = '',
  warning = false,
  ...props
}: PropTypes) => {
  const hasIcon = !!iconName;

  const dropdownItemClass = classNames('text-sm py-0_625 pr-0_625', className, {
    'pl-0': hasIcon,
    'text-primary': warning
  });

  const dropdownItemIconClass = classNames('w-1_125 mx-0_625', iconClassName);

  return (
    <DropdownItemComponent className={dropdownItemClass} {...props}>
      {hasIcon && <Icon className={dropdownItemIconClass} name={iconName} />}
      {text}
    </DropdownItemComponent>
  );
};

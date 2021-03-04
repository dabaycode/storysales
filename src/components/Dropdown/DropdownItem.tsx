import React from 'react';
import cn from 'classnames';
import { DropdownItem as DropdownItemComponent } from 'reactstrap';
import Icon from '@components/icon/icon';
import './DropdownItem.scss';

const CLASS_NAME = 'DropdownItem';

type PropTypes = {
  className?: string;
  iconName?: string;
  iconClassName?: string;
  text?: string;
  warning?: boolean;
  isSelected?: boolean;
  onClick?: () => void;
  onKeyDown?: () => void;
  [key: string]: any;
};

export const DropdownItem = ({
  className = '',
  iconName = '',
  iconClassName = '',
  text = '',
  warning = false,
  isSelected = false,
  ...props
}: PropTypes) => {
  const hasIcon = !!iconName;

  const dropdownItemClass = cn('text-sm text-white py-0_625 pr-0_625', CLASS_NAME, className, {
    'pl-0': hasIcon,
    'text-primary': warning
  });

  const dropdownItemIconClass = cn('w-1_125 mx-0_625', iconClassName);

  return (
    <DropdownItemComponent active={isSelected} className={dropdownItemClass} {...props}>
      {hasIcon && <Icon className={dropdownItemIconClass} name={iconName} />}
      {text}
    </DropdownItemComponent>
  );
};

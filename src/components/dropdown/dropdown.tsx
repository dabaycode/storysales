import React from 'react';
import cn from 'classnames';
import { Dropdown as DropdownComponent } from 'reactstrap';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
  [key: string]: any;
};

export const Dropdown = ({ className = '', children, ...props }: PropsType) => {
  const dropdownClasses = cn('', className);

  return (
    <DropdownComponent className={dropdownClasses} {...props}>
      {children}
    </DropdownComponent>
  );
};

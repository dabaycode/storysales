import React from 'react';
import classNames from 'classnames';
import { DropdownMenu as DropdownMenuComponent } from 'reactstrap';

export const colors = {
  WHITE: 'white',
  BLACK: 'black'
};

type PropsType = {
  color?: string;
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
  [key: string]: any;
};

export const DropdownMenu = ({ className, children, color = 'white', ...props }: PropsType) => {
  const menuClasses = classNames('opacity-100', className, {
    'bg-black': color === colors.BLACK,
    'bg-white': color === colors.WHITE
  });

  return (
    <DropdownMenuComponent className={menuClasses} {...props}>
      {children}
    </DropdownMenuComponent>
  );
};

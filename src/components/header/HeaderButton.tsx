import React from 'react';
import classNames from 'classnames';
import { Button } from 'components/button';

type PropsType = {
  color?: string;
  href?: string;
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
  [key: string]: any;
};

export const HeaderButton = ({
  className = '',
  color = 'dark',
  children = null,
  ...props
}: PropsType) => {
  const headerButtonClasses = classNames('header-btn py-0 shadow-none', className);

  return (
    <Button {...props} className={headerButtonClasses} color={color} size="xs" uppercase>
      {children}
    </Button>
  );
};

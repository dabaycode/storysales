import React from 'react';
import classNames from 'classnames';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const TableHead = ({ className = '', children }: PropsType) => {
  const headClasses = classNames(
    'd-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue grid-table-head text-sm font-weight-bold h-2_5',
    className
  );

  return <div className={headClasses}>{children}</div>;
};

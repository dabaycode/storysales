import React from 'react';
import classNames from 'classnames';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const TableRow = ({ className = '', children }: PropsType) => {
  const rowClasses = classNames(
    'grid-table-row d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue relative h-3',
    className
  );

  return <div className={rowClasses}>{children}</div>;
};

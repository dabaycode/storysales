import React from 'react';
import cn from 'classnames';

type PropsType = {
  name: string;
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const TableCellHead = ({ className = '', children, name }: PropsType) => {
  const cellHeadClasses = classNames('grid-table-cell cell-heading text-truncate', className, name);

  return <div className={cellHeadClasses}>{children}</div>;
};

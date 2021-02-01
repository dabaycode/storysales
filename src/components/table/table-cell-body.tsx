import React from 'react';
import cn from 'classnames';

type PropsType = {
  name: string;
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const TableCellBody = ({ className = '', children, name }: PropsType) => {
  const cellBodyClasses = classNames('grid-table-cell cell-body', className, name);

  return <div className={cellBodyClasses}>{children}</div>;
};

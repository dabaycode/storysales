import React from 'react';
import classNames from 'classnames';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const Table = ({ className = '', children }: PropsType) => {
  const tableClasses = classNames('grid-table bg-white rounded', className);

  return <div className={tableClasses}>{children}</div>;
};

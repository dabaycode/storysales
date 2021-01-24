import React from 'react';
import classNames from 'classnames';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const ModalContainer = ({ className = '', children }: PropsType) => {
  const containerClasses = classNames('p-1_875', className);

  return <div className={containerClasses}>{children}</div>;
};

import React from 'react';
import classNames from 'classnames';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const ModalTitle = ({ className, children }: PropsType) => {
  const titleClasses = classNames('h4 text-truncate flex-fill', className);

  return <h4 className={titleClasses}>{children}</h4>;
};

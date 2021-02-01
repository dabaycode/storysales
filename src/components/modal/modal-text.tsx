import React from 'react';
import cn from 'classnames';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const ModalText = ({ className, children }: PropsType) => {
  const textClasses = classNames('text-md', className);

  return <div className={textClasses}>{children}</div>;
};

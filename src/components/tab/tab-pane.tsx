import React from 'react';
import classNames from 'classnames';
import './tab-container.scss';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const TabPane = ({ className = '', children, ...props }: PropsType) => {
  const tabClasses = classNames('tab-container', className);

  return (
    <div className={tabClasses} {...props}>
      {children}
    </div>
  );
};

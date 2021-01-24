import React from 'react';
import classNames from 'classnames';
import { ModalTitle } from './modal-title';

type PropsType = {
  title?: string;
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const ModalHeader = ({ className, title = '', children }: PropsType) => {
  const headerClasses = classNames('d-flex flex-nowrap align-items-center mb-1_25', className);

  return (
    <header className={headerClasses}>
      {title && <ModalTitle>{title}</ModalTitle>}
      {children}
    </header>
  );
};

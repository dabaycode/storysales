import React from 'react';
import cn from 'classnames';
import { ModalTitleOld } from './modal-title-old';

type PropsType = {
  title?: string;
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const ModalHeader = ({ className, title = '', children }: PropsType) => {
  const headerClasses = cn('d-flex flex-nowrap align-items-center mb-1_25', className);

  return (
    <header className={headerClasses}>
      {title && <ModalTitleOld>{title}</ModalTitleOld>}
      {children}
    </header>
  );
};

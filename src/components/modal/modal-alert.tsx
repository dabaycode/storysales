import React from 'react';
import classNames from 'classnames';
import { Alert } from 'reactstrap';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const ModalAlert = ({ className = '', children }: PropsType) => {
  const alertClasses = classNames('text-sm-2 rounded p-0_9375 bg-blue text-dark', className);

  return (
    <Alert className={alertClasses} color="info" fade={false}>
      {children}
    </Alert>
  );
};

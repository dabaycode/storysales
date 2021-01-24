import React from 'react';
import classNames from 'classnames';
import { Alert } from 'reactstrap';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const FormAlert = ({ className = '', children }: PropsType) => {
  const alertClasses = classNames('form-alert text-sm px-0_875 py-0_5 text-white', className);

  return (
    <Alert className={alertClasses} color="danger2" fade={false}>
      {children}
    </Alert>
  );
};

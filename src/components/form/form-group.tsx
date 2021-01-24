import React from 'react';
import classNames from 'classnames';
import { FormGroup as FormGroupComponent } from 'reactstrap';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
  [key: string]: any;
};

export const FormGroup = ({ className = '', children, ...props }: PropsType) => {
  const groupClasses = classNames('form-group position-relative', className);

  return (
    <FormGroupComponent className={groupClasses} {...props}>
      {children}
    </FormGroupComponent>
  );
};

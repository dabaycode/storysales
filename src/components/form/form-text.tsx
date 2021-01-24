import React from 'react';
import classNames from 'classnames';
import { FormText as FormTextComponent } from 'reactstrap';

export const colors = {
  BLACK: 'black',
  WHITE: 'white'
};

type PropsType = {
  color?: string;
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
  [key: string]: any;
};

export const FormText = ({
  className = '',
  children,
  color = colors.WHITE,
  ...props
}: PropsType) => {
  const hasClassName = className;

  const textClasses = classNames(
    'form-text text-xs text-opacity-50 mt-0_5 d-block',
    {
      'text-white': !hasClassName && color === colors.WHITE,
      'text-black': !hasClassName && color === colors.BLACK
    },
    className
  );

  return (
    <FormTextComponent className={textClasses} {...props}>
      {children}
    </FormTextComponent>
  );
};

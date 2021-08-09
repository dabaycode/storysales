import React from 'react';
import cn from 'classnames';
import { Modal as ModalComponent } from 'reactstrap';

export const colors = {
  DARK: 'dark',
  WHITE: 'white'
};

type PropsType = {
  color?: string;
  className?: string;
  modalClassName?: string;
  contentClassName?: string;
  isStatic?: boolean;
  children?: Array<React.ReactNode> | React.ReactNode;
  [key: string]: any;
};

export const ModalOld = ({
  className = '',
  modalClassName = '',
  contentClassName = '',
  color = colors.DARK,
  isStatic = false,
  children,
  ...props
}: PropsType) => {
  const hasClassName = !className;

  const modalClasses = cn(
    {
      'modal-static': isStatic
    },
    modalClassName
  );

  const contentClasses = cn(
    'shadow-none',
    {
      'modal-color-dark bg-dark text-white': color === colors.DARK,
      'modal-color-white bg-white text-black': color === colors.WHITE
    },
    contentClassName
  );

  const classes = cn(
    {
      'my-0': !hasClassName && isStatic
    },
    className
  );

  if (isStatic) {
    return (
      <ModalComponent
        backdrop={false}
        className={classes}
        contentClassName={contentClasses}
        fade={false}
        isOpen
        modalClassName={modalClasses}
        noBody
        {...props}
      >
        {children}
      </ModalComponent>
    );
  }

  return (
    <ModalComponent
      className={classes}
      contentClassName={contentClasses}
      modalClassName={modalClasses}
      noBody
      {...props}
    >
      {children}
    </ModalComponent>
  );
};

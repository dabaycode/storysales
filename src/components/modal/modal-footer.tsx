import React from 'react';
import classNames from 'classnames';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
};

export const ModalFooter = ({ className = '', children }: PropsType) => {
  const footerClasses = classNames(
    'd-flex flex-nowrap align-items-center bg-black rounded-bottom justify-content-end py-1_25 px-1_875 mx-n1_875 mb-n1_875 mt-1_25',
    className
  );

  return <footer className={footerClasses}>{children}</footer>;
};

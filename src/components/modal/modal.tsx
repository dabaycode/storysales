import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Modal } from 'reactstrap';

export const colors = {
  DARK: 'dark',
  WHITE: 'white'
};

export const ModalComponent = ({
  className,
  modalClassName,
  contentClassName,
  color,
  isStatic,
  children,
  ...props
}) => {
  const hasClassName = !className;

  const modalClasses = classNames(
    {
      'modal-static': isStatic
    },
    modalClassName
  );

  const contentClasses = classNames(
    'shadow-none',
    {
      'modal-color-dark bg-dark text-white': color === colors.DARK,
      'modal-color-white bg-white text-black': color === colors.WHITE
    },
    contentClassName
  );

  const classes = classNames(
    {
      'my-0': !hasClassName && isStatic
    },
    className
  );

  if (isStatic) {
    return (
      <Modal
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
      </Modal>
    );
  }

  return (
    <Modal
      className={classes}
      contentClassName={contentClasses}
      modalClassName={modalClasses}
      noBody
      {...props}
    >
      {children}
    </Modal>
  );
};

ModalComponent.propTypes = {
  className: PropTypes.string,
  modalClassName: PropTypes.string,
  contentClassName: PropTypes.string,
  color: PropTypes.string,
  isStatic: PropTypes.bool,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

ModalComponent.defaultProps = {
  className: '',
  modalClassName: '',
  contentClassName: '',
  color: colors.DARK,
  isStatic: false
};

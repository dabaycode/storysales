import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import ModalTitle from './modal-title';

const ModalHeader = ({ className, title, children }) => {
  const headerClasses = classNames('d-flex flex-nowrap align-items-center mb-1_25',
    className,
  );

  return (
    <header className={headerClasses}>
      {title && (
        <ModalTitle>{title}</ModalTitle>
      )}
      {children}
    </header>
  );
};

ModalHeader.propTypes = {
  className: PropTypes.string,
  title: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

ModalHeader.defaultProps = {
  title: '',
  className: '',
};

export default ModalHeader;

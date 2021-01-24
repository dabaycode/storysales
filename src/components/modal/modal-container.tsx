import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

export const ModalContainer = ({ className, children }) => {
  const containerClasses = classNames('p-1_875', className);

  return <div className={containerClasses}>{children}</div>;
};

ModalContainer.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

ModalContainer.defaultProps = {
  className: ''
};

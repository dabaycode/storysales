import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

export const ModalText = ({ className, children }) => {
  const textClasses = classNames('text-md', className);

  return <div className={textClasses}>{children}</div>;
};

ModalText.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

ModalText.defaultProps = {
  className: ''
};

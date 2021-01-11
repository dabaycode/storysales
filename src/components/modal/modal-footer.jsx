import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const ModalFooter = ({ className, children }) => {
  const footerClasses = classNames('d-flex flex-nowrap align-items-center bg-black rounded-bottom justify-content-end py-1_25 px-1_875 mx-n1_875 mb-n1_875 mt-1_25',
    className,
  );

  return (
    <footer className={footerClasses}>
      {children}
    </footer>
  );
};

ModalFooter.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

ModalFooter.defaultProps = {
  className: '',
};

export default ModalFooter;

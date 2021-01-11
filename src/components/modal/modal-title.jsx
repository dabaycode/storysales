import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const ModalTitle = ({ className, children }) => {
  const titleClasses = classNames('h4 text-truncate flex-fill',
    className,
  );

  return (
    <h4 className={titleClasses}>
      {children}
    </h4>
  );
};

ModalTitle.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

ModalTitle.defaultProps = {
  className: '',
};

export default ModalTitle;

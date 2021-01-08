import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './tab-container.scss'

const TabContainer = ({ className, children, ...props }) => {
  const tabClasses = classNames('tab-container', className)

  return (
    <div className={tabClasses} {...props}>
      {children}
    </div>
  );
};

TabContainer.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]).isRequired,
  className: PropTypes.string,
};

TabContainer.defaultProps = {
  className: '',
};

export default TabContainer;

import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const Table = ({ className, children }) => {
  const tableClasses = classNames('grid-table bg-white rounded', className);

  return (
    <div className={tableClasses}>
      {children}
    </div>
  );
};

Table.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

Table.defaultProps = {
  className: '',
};

export default Table;

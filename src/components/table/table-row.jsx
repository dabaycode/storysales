import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const TableRow = ({ className, children }) => {
  const rowClasses = classNames('grid-table-row d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue relative h-3', className);

  return (
    <div className={rowClasses}>
      {children}
    </div>
  );
};

TableRow.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

TableRow.defaultProps = {
  className: '',
};

export default TableRow;

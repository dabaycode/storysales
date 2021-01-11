import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const TableHead = ({ className, children }) => {
  const headClasses = classNames('d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue grid-table-head text-sm font-weight-bold h-2_5', className);

  return (
    <div className={headClasses}>
      {children}
    </div>
  );
};

TableHead.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

TableHead.defaultProps = {
  className: '',
};

export default TableHead;

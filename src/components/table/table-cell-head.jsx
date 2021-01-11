import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const TableCellHead = ({ className, children, name }) => {
  const cellHeadClasses = classNames('grid-table-cell cell-heading text-truncate', className, name);

  return (
    <div className={cellHeadClasses}>
      {children}
    </div>
  );
};

TableCellHead.propTypes = {
  className: PropTypes.string,
  name: PropTypes.string.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

TableCellHead.defaultProps = {
  className: '',
};

export default TableCellHead;

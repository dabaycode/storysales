import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

const TableCellBody = ({ className, children, name }) => {
  const cellBodyClasses = classNames('grid-table-cell cell-body', className, name);

  return (
    <div className={cellBodyClasses}>
      {children}
    </div>
  );
};

TableCellBody.propTypes = {
  className: PropTypes.string,
  name: PropTypes.string.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

TableCellBody.defaultProps = {
  className: '',
};

export default TableCellBody;

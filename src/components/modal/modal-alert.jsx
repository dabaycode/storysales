import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Alert } from 'reactstrap';

const ModalAlert = ({ className, children }) => {
  const alertClasses = classNames('text-sm-2 rounded p-0_9375 bg-blue text-dark',
    className,
  );

  return (
    <Alert color="info" fade={false} className={alertClasses}>
      {children}
    </Alert>
  );
};

ModalAlert.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

ModalAlert.defaultProps = {
  className: '',
};

export default ModalAlert;

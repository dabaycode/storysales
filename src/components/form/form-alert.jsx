import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Alert } from 'reactstrap';

const FormAlert = ({ className, children }) => {
  const alertClasses = classNames('form-alert text-sm px-0_875 py-0_5 text-white',
    className,
  );

  return (
    <Alert color="danger2" fade={false} className={alertClasses}>
      {children}
    </Alert>
  );
};

FormAlert.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

FormAlert.defaultProps = {
  className: '',
};

export default FormAlert;

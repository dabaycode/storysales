import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { FormGroup } from 'reactstrap';
import './form-group.scss'

const FormGroupComponent = ({ className, children, ...props }) => {
  const groupClasses = classNames('form-group position-relative', className)

  return (
    <FormGroup className={groupClasses} {...props}>
      {children}
    </FormGroup>
  );
};

FormGroupComponent.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]).isRequired,
  className: PropTypes.string,
};

FormGroupComponent.defaultProps = {
  className: '',
};

export default FormGroupComponent;

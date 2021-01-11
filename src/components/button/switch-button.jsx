import React from 'react';
import PropTypes from 'prop-types';
import { CustomInput } from 'reactstrap';
import Button from './button';

const SwitchButton = ( { id, name, label, color, className, disabled, size, ...props }) => (
  <Button className={className} color={color} tag="div" disabled={disabled} size={size}>
    <CustomInput type="switch" id={id} name={name} label={label} disabled={disabled} {...props} />
  </Button>
)

SwitchButton.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
  disabled: PropTypes.bool,
  size: PropTypes.string,
};

SwitchButton.defaultProps = {
  className: '',
  color: '',
  id: '',
  name: '',
  label: '',
  size: 'md',
  disabled: false,
};

export default SwitchButton;

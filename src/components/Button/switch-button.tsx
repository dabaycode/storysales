import React from 'react';
import { Input } from 'reactstrap';
import { Button } from './Button';

type PropTypes = {
  className?: string;
  color?: string;
  id?: string;
  name?: string;
  label?: string;
  disabled?: boolean;
  size?: string;
  onClick?: () => void;
  [key: string]: any;
};

export const SwitchButton = ({
  className = '',
  color = '',
  id = '',
  name = '',
  label = '',
  size = 'md',
  disabled = false,
  ...props
}: PropTypes) => (
  <Button className={className} color={color} disabled={disabled} size={size} tag="div">
    <div className="form-check form-switch">
      {label && <label className="form-check-label" htmlFor={id}>{label}</label>}
      <Input disabled={disabled} id={id} name={name} type="checkbox" {...props} />
    </div>
  </Button>
);

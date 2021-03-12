import React from 'react';
import { CustomInput } from 'reactstrap';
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
    <CustomInput disabled={disabled} id={id} label={label} name={name} type="switch" {...props} />
  </Button>
);

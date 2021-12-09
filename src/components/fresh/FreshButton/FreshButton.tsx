import React from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import { ButtonType } from './_types';
import './FreshButton.scss';

type PropTypes = {
  className?: string;
  disabled?: boolean;

  type?: ButtonType;
  leftIcon?: React.ElementType;
  size?: 'lg' | 'md' | 'sm';
  text: string;
  onClick?: (params: any) => void;
};

const b = block('FreshButton');

export const FreshButton = ({
  className,
  size = 'lg',
  text,
  disabled,
  type = 'button',
  leftIcon: LeftIcon,
  onClick
}: PropTypes) => (
  <button
    className={cn(b({ size }).toString(), className)}
    disabled={disabled}
    type={type}
    onClick={onClick}
  >
    {LeftIcon && <LeftIcon />}
    {text && <span className={b('text', { marginLeft: !!LeftIcon })}>{text}</span>}
  </button>
);

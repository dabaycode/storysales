import React, { useCallback } from 'react';
import cn from 'classnames';
import { ButtonType, ButtonColorsType } from './_types';

import './Button.scss';

const CLASS_NAME = 'Button';

type PropsType = {
  name?: string;
  text?: string;
  color?: ButtonColorsType;
  type?: ButtonType;
  leftIcon?: React.ElementType;
  rightIcon?: React.ElementType;
  buttonClassName?: string;
  onClick?: any;
  disabled?: boolean;
  block?: boolean;
};

export const Button = ({
  name = '',
  text = '',
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  color = 'pink',
  buttonClassName,
  type = 'button',
  onClick,
  disabled,
  block
}: PropsType) => {
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (onClick) {
        onClick({ event, name });
      }
    },
    [name, onClick]
  );

  return (
    <button
      className={cn(
        CLASS_NAME,
        { [`${CLASS_NAME}--${color}`]: color, [`${CLASS_NAME}_block`]: block },
        buttonClassName
      )}
      disabled={disabled}
      type={type}
      onClick={handleClick}
    >
      {LeftIcon && <LeftIcon />}
      {text && (
        <span className={cn(`${CLASS_NAME}__text`, LeftIcon && `${CLASS_NAME}__text_marginLeft`)}>
          {text}
        </span>
      )}
      {RightIcon && <RightIcon />}
    </button>
  );
};

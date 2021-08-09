import React, { FunctionComponent } from 'react';
import block from 'bem-cn';
import './HeaderButton.scss';
import { Icon } from '@components';

const b = block('HeaderButton');

interface Props {
  color: 'primary' | 'accent';
  onClick?(): void;
  icon?: string;
  iconVariant?: string;
}

const HeaderButton: FunctionComponent<Props> = (props) => {
  const { children, color, onClick, icon, iconVariant } = props;

  return (
    <button className={b({ color })} onClick={onClick}>
      {icon && <Icon className={b('icon').toString()} name={icon} variant={iconVariant} />}
      {children}
    </button>
  );
};

export default HeaderButton;

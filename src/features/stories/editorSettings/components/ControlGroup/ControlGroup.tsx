import React from 'react';
import block from 'bem-cn';
import './ControlGroup.scss';
import { Icon } from '@components';

const b = block('ControlGroup');

interface Props {
  unlock?: boolean;
  lock?: boolean;
  sub?: boolean;
}

export const ControlGroup: React.FC<Props> = (props) => {
  const { children, sub, lock, unlock } = props;

  return (
    <div className={b()}>
      <div className={b('items', { sub })}>{children}</div>
      {lock && <Icon className={b('lockIcon').toString()} name="lock" />}
      {unlock && <Icon className={b('lockIcon').toString()} name="unlock" />}
    </div>
  );
};

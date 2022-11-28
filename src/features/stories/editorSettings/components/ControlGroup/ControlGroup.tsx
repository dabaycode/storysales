import React from 'react';
import block from 'bem-cn';
import './ControlGroup.scss';
import { Icon } from '@components';

const b = block('ControlGroup');

interface Props {
  isLocked?: boolean;
  sub?: boolean;
  onLockChange?(isLocked: boolean): void;
}

export const ControlGroup: React.FC<Props> = (props) => {
  const { children, onLockChange, sub, isLocked } = props;

  const handleLockChange = () => {
    onLockChange && onLockChange(!isLocked);
  };

  return (
    <div className={b()}>
      <div className={b('items', { sub })}>{children}</div>
      {isLocked !== undefined && (
        <>
          {isLocked ? (
            <button className={b('lockBtn')} disabled={!onLockChange} onClick={handleLockChange}>
              <Icon className={b('lockIcon').toString()} name="lock" />
            </button>
          ) : (
            <button className={b('lockBtn')} disabled={!onLockChange} onClick={handleLockChange}>
              <Icon className={b('lockIcon').toString()} name="unlock" />
            </button>
          )}
        </>
      )}
    </div>
  );
};

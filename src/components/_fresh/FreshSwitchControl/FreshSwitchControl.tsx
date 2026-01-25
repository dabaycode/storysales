import React from 'react';
import block from 'bem-cn';
import { Input } from 'reactstrap';
import { nanoid } from 'nanoid';
import './FreshSwitchControl.scss';

interface Props {
  className?: string;
  onToggle(): void;
  isChecked: boolean;
  isDisabled?: boolean;
  size?: 'sm' | 'lg';
}

export const FreshSwitchControl: React.FunctionComponent<Props> = ({
  className,
  onToggle,
  isChecked,
  isDisabled,
  size = 'lg'
}) => {
  const b = block('FreshSwitchControl');

  return (
    <div className={`form-check form-switch ${size === 'sm' ? 'form-check-sm' : ''}`}>
      <Input
        checked={isChecked}
        className={`${b('switch', { [size]: true })} ${className || ''}`}
        disabled={isDisabled}
        id={`accordion_${nanoid()}`}
        type="checkbox"
        onChange={onToggle}
      />
    </div>
  );
};

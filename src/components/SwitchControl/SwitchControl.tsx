import React from 'react';
import block from 'bem-cn';
import { Input } from 'reactstrap';
import { nanoid } from 'nanoid';
import './SwitchControl.scss';

interface Props {
  className?: string;
  onToggle(): void;
  isChecked: boolean;
  isDisabled?: boolean;
}

export const SwitchControl: React.FunctionComponent<Props> = ({
  className,
  isChecked,
  isDisabled,
  onToggle
}) => {
  const b = block('SwitchControl');

  return (
    <div className="form-check form-switch">
      <Input
        checked={isChecked}
        className={`${b('switch', { disabled: isDisabled })} ${className || ''}`}
        disabled={isDisabled}
        id={`accordion_${nanoid()}`}
        type="checkbox"
        onChange={onToggle}
      />
    </div>
  );
};

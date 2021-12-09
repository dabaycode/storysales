import React from 'react';
import block from 'bem-cn';
import { CustomInput } from 'reactstrap';
import { v4 as uuidv4 } from 'uuid';
import './FreshSwitchControl.scss';

interface Props {
  className?: string;
  onToggle(): void;
  isChecked: boolean;
}

export const FreshSwitchControl: React.FunctionComponent<Props> = ({
  className,
  onToggle,
  isChecked
}) => {
  const b = block('FreshSwitchControl');

  return (
    <CustomInput
      bsSize="lg"
      checked={isChecked}
      className={`${b('switch')}`}
      id={`accordion_${uuidv4()}`}
      type="switch"
      onChange={onToggle}
    />
  );
};

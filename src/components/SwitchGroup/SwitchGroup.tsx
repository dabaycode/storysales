import React from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import { CustomInput } from 'reactstrap';
import { Accordion } from '../Accordion';
import './SwitchGroup.scss';

interface Props {
  label: string;
  className?: string;
  onToggle(): void;
  isChecked: boolean;
}

export const SwitchGroup: React.FunctionComponent<Props> = ({
  label,
  className,
  onToggle,
  isChecked
}) => {
  const b = block('SwitchGroup');

  return (
    <div className={`${b()} ${className}`}>
      <CustomInput
        bsSize="lg"
        checked={isChecked}
        className={`${b('switch')}`}
        id={`accordion_${label.replace(/\s/g, '')}`}
        type="switch"
        onChange={onToggle}
      />
      <span className={b('label')}>{label}</span>
    </div>
  );
};

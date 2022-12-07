import React from 'react';
import block from 'bem-cn';
import './SwitchGroup.scss';
import { SwitchControl } from '@components';

interface Props {
  label: string | React.ReactChild;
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
      <span className={b('label')}>{label}</span>
      <SwitchControl isChecked={isChecked} onToggle={onToggle} />
    </div>
  );
};

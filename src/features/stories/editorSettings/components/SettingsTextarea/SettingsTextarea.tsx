import React from 'react';
import block from 'bem-cn';
import './SettingsTextarea.scss';

const b = block('SettingsTextarea');

interface Props {
  value: string;
  onChange(value: string): void;
}

export const SettingsTextarea: React.FC<Props> = ({ onChange, value }) => {
  const handleChange: React.ChangeEventHandler<HTMLTextAreaElement> = (event) => {
    onChange(event.target.value);
  };

  return <textarea className={b()} value={value} onChange={handleChange} />;
};

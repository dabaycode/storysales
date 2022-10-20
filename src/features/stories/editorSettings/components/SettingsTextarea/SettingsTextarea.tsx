import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import './SettingsTextarea.scss';
import { useDebounce } from '@hooks';

const b = block('SettingsTextarea');

interface Props {
  value: string;
  onChange(value: string): void;
}

export const SettingsTextarea: React.FC<Props> = ({ value, onChange }) => {
  const [state, setState] = useState(value);

  const stateChanged = useDebounce(state);

  useEffect(() => {
    onChange(state);
  }, [stateChanged]);

  return <textarea className={b()} value={state} onChange={(e) => setState(e.target.value)} />;
};

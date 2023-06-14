import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import './FreshTextarea.scss';

const b = block('FreshTextarea');

interface FreshTextareaProps {
  isMarginBottom?: boolean;
  className?: string;
  value: string;
  onChange(value: string): void;
  placeholder?: string;
}

export const FreshTextarea: React.FC<FreshTextareaProps> = ({
  className,
  isMarginBottom,
  value,
  placeholder,
  onChange
}) => {
  const [state, setState] = useState(value);

  useEffect(() => {
    setState(value);
  }, [value]);

  useEffect(() => {
    onChange(state);
  }, [state]);

  return (
    <textarea
      className={`${b({ marginBottom: isMarginBottom })} ${className ?? ''}`}
      placeholder={placeholder}
      value={state}
      onChange={(e) => setState(e.target.value)}
    />
  );
};

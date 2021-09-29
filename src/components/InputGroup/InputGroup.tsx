import React from 'react';
import { FormGroup, FormLabel } from '@components';
import { Input } from '../Input/Input';

interface Props {
  input: Partial<React.InputHTMLAttributes<HTMLInputElement>>;
  label: string;
  type: string;
  placeholder?: string;
  onChange: any;
  theme?: 'light' | 'dark';
  className?: string;
  iconName?: string;
  iconClassName?: string;
  meta: {
    touched: any;
    error: any;
    warning: any;
  };
}

export const InputGroup: React.FunctionComponent<Props> = (props) => {
  const {
    input,
    label,
    type,
    theme = 'light',
    placeholder,
    onChange,
    className,
    iconName,
    iconClassName,
    meta: { touched, error, warning }
  } = props;

  return (
    <FormGroup className={className}>
      <FormLabel
        color={theme === 'light' ? 'black' : 'white'}
        iconClassName={iconClassName}
        iconName={iconName}
      >
        {label}
      </FormLabel>
      <Input input={{ ...input, type, onChange }} placeholder={placeholder} theme={theme} />
      {touched &&
        ((error && (
          <span style={{ fontSize: '12px', lineHeight: '15px', color: '#FF00D0' }}>{error}</span>
        )) ||
          (warning && <span>{warning}</span>))}
    </FormGroup>
  );
};

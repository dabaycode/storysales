import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { Scrubber } from '@components';
import './SettingsInput.scss';

const b = block('SettingsInput');

interface Props {
  type: 'text' | 'number';
  icon?: React.ReactNode;
  prefix?: string;
  postfix?: string;
  value?: string | number;
  onChange?(value: string | number): void;
  disabled?: boolean;
  min?: number;
  max?: number;
  className?: string;
  inputClassName?: string;
  valuePostfix?: string;
  grow?: boolean;
}

export const SettingsInput: React.FC<Props> = (props) => {
  const {
    onChange,
    icon,
    prefix,
    postfix,
    type,
    grow,
    value,
    disabled,
    min,
    max,
    inputClassName,
    className,
    valuePostfix
  } = props;

  const [valueWithPostFix, setValueWithPostfix] = useState<string>('');

  useEffect(() => {
    if (valuePostfix && value !== undefined) {
      setValueWithPostfix(`${value}${valuePostfix}`);
    }
  }, [value, valuePostfix]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (valuePostfix && type === 'text') {
      const newValue = event.target.value.replace(valuePostfix, '');

      if (onChange) {
        if (newValue) {
          onChange(+newValue || 0);
        }
      }

      return;
    }

    if (type === 'number') {
      onChange && onChange(parseInt(event.target.value, 10));
      return;
    }

    onChange && onChange(event.target.value);
  };

  const handleChangeScrub = (num: number) => {
    onChange && onChange(num);
  };

  const wrapScrub = (content: React.ReactNode) => {
    if (type === 'number') {
      return (
        <Scrubber
          max={max || 9999}
          min={min || 0}
          steps={1}
          value={Number(value)}
          onChange={handleChangeScrub}
          onScrubEnd={() => {}}
        >
          {content}
        </Scrubber>
      );
    }

    return content;
  };

  return (
    <div
      className={`${b({
        withIcon: !!icon,
        withPrefix: !!prefix,
        withPostfix: !!postfix,
        grow: !!grow,
        disabled
      })} ${className || ''}`}
    >
      {prefix && wrapScrub(<div className={b('prefix')}>{prefix}</div>)}
      {icon && wrapScrub(<div className={b('icon')}>{icon}</div>)}
      <input
        className={`${b('input')} ${inputClassName || ''}`}
        disabled={disabled}
        max={max || 9999}
        min={min || 0}
        type={type}
        value={valuePostfix ? valueWithPostFix : value}
        onChange={handleChange}
      />
      {postfix && <div className={b('postfix')}>{postfix}</div>}
    </div>
  );
};

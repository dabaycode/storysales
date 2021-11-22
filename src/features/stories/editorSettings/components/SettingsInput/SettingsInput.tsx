import React from 'react';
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
}

export const SettingsInput: React.FC<Props> = (props) => {
  const {
    onChange,
    icon,
    prefix,
    postfix,
    type,
    value,
    disabled,
    min,
    max,
    inputClassName,
    className,
    valuePostfix
  } = props;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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
          max={max || 100}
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
        disabled
      })} ${className || ''}`}
    >
      {prefix && wrapScrub(<div className={b('prefix')}>{prefix}</div>)}
      {icon && wrapScrub(<div className={b('icon')}>{icon}</div>)}
      <input
        className={`${b('input')} ${inputClassName || ''}`}
        disabled={disabled}
        type={type}
        value={valuePostfix && type === 'text' ? `${value}${valuePostfix}` : value}
        onChange={handleChange}
      />
      {postfix && <div className={b('postfix')}>{postfix}</div>}
    </div>
  );
};

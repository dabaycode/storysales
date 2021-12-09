import React from 'react';
import block from 'bem-cn';
import './FreshCheckbox.scss';

const b = block('FreshCheckbox');

interface Props {
  label: string | React.ReactNode;
  name: string;
  invalid?: boolean;
  value: boolean;
  onChange?(): void;
}

export const FreshCheckbox: React.FunctionComponent<Props> = (props) => {
  const { label, name, value, onChange, invalid } = props;

  return (
    // eslint-disable-next-line jsx-a11y/label-has-associated-control
    <label className={b()}>
      <input
        checked={value}
        className={b('checkbox')}
        name={name}
        type="checkbox"
        onChange={onChange}
      />
      <div className={b('customCheckbox', { checked: value, invalid })}>
        {value && (
          <svg
            fill="none"
            height="8"
            viewBox="0 0 12 8"
            width="12"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11 1L4.125 7L1 4.27273"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        )}
      </div>
      <div className={b('label')}>{label}</div>
    </label>
  );
};

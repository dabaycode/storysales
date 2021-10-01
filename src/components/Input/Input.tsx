import React from 'react';
import block from 'bem-cn';
import './Input.scss';

const b = block('Input');

interface Props {
  input: Partial<React.InputHTMLAttributes<HTMLInputElement>>;
  icon?: React.ReactNode;
  controls?: React.ReactNode;
  invalid?: boolean;
  theme?: 'dark' | 'light';
  placeholder?: string;
}

const ViewPasswordIcon: React.FC = () => (
  <svg fill="none" height="18" viewBox="0 0 18 18" width="18" xmlns="http://www.w3.org/2000/svg">
    <g opacity="0.5">
      <path
        d="M9 3C5 3 2 7 1 9C2 11 5 15 9 15C13 15 16 11 17 9C16 7 13 3 9 3Z"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        clipRule="evenodd"
        d="M9 12C10.6569 12 12 10.6569 12 9C12 7.34315 10.6569 6 9 6C7.34315 6 6 7.34315 6 9C6 10.6569 7.34315 12 9 12ZM10 9C10.5523 9 11 8.55228 11 8C11 7.44772 10.5523 7 10 7C9.44772 7 9 7.44772 9 8C9 8.55228 9.44772 9 10 9Z"
        fill="white"
        fillRule="evenodd"
      />
    </g>
  </svg>
);

const Input: React.FC<Props> = (props) => {
  const { input, icon, controls, theme, placeholder, invalid } = props;
  const { type, ...rest } = input;

  const [stateType, setType] = React.useState(type);
  const handleToggleType = () => setType(stateType === 'password' ? 'text' : 'password');

  return (
    <div className={b({ theme })}>
      {icon && <div className={b('leftIcon')}>{icon}</div>}
      <input
        className={b('input', { theme, invalid })}
        type={stateType}
        {...rest}
        placeholder={placeholder}
      />
      <div className={b('rightControls')}>
        {controls}
        {type === 'password' && (
          <button className={b('control')} type="button" onClick={handleToggleType}>
            <ViewPasswordIcon />
          </button>
        )}
      </div>
    </div>
  );
};

Input.defaultProps = {
  theme: 'dark'
};

export { Input };

import React, { RefObject } from 'react';
import block from 'bem-cn';
import { Icon } from '@components';
import { useVisible } from '@hooks';
import './SettingsDropdownButton.scss';

const b = block('SettingsDropdownButton');

interface Props {
  icon: React.ReactNode;
  options: Array<{ value: any; title: string }>;
  onChange(value: any): void;
  onClick(): void;
}

export const SettingsDropdownButton: React.FC<Props> = ({
  children,
  options,
  onChange,
  onClick,
  icon
}) => {
  const { ref, isVisible, additionalRef, setIsVisible } = useVisible(false);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  const handleSelect = (newValue: any) => () => {
    onChange(newValue);
    setIsVisible(false);
  };

  return (
    <div className={b('container')}>
      <div className={b('menu', { open: isVisible })} ref={ref}>
        {options.map((option, index) => (
          <button
            className={b('option')}
            key={`${JSON.stringify(option.value)}-${index}`}
            onClick={handleSelect(option.value)}
          >
            {`${option.title}`}
          </button>
        ))}
      </div>

      <div className={b()}>
        <div className={b('titleContainer')} onClick={onClick}>
          <span className={b('icon')}>{icon}</span>
          <span className={b('title')}>{children}</span>
        </div>
        <div
          className={b('btn')}
          ref={additionalRef as RefObject<HTMLDivElement>}
          onClick={handleToggle}
        >
          <Icon className={b('chevron').toString()} name="chevron-down-fresh" variant="icons" />
        </div>
      </div>
    </div>
  );
};

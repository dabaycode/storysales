import React from 'react';
import block from 'bem-cn';
import './SettingsSelect.scss';
import { Icon } from '@components';
import { useVisible } from '@hooks';

const b = block('SettingsSelect');

interface Props {
  value: string | number;
  options: Array<{ value: string | number; title: string }>;
  onChange(value: string | number): void;
}

export const SettingsSelect: React.FC<Props> = (props) => {
  const { onChange, options, value } = props;

  const { ref, isVisible, setIsVisible } = useVisible(false);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  const handleSelect = (newValue: string | number) => () => {
    onChange(newValue);
    setIsVisible(false);
  };

  const selectedTitle = options.find((option) => option.value === value)?.title;

  return (
    <div className={b()}>
      <button className={b('btn')} onClick={handleToggle}>
        <span className={b('title')}>{`${selectedTitle}`}</span>
        <Icon
          className={b('chevron').toString()}
          color="white"
          name="chevron-down"
          variant="editor"
        />
      </button>
      <div className={b('menu', { open: isVisible })} ref={ref}>
        {options.map((option) => (
          <button
            className={b('option', { current: option.value === value })}
            key={option.value}
            onClick={handleSelect(option.value)}
          >
            {`${option.title}`}
          </button>
        ))}
      </div>
    </div>
  );
};

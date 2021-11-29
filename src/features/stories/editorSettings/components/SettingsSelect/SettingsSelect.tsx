import React from 'react';
import block from 'bem-cn';
import './SettingsSelect.scss';
import { Icon } from '@components';
import { useVisible } from '@hooks';

const b = block('SettingsSelect');

interface Props {
  value: any;
  options: Array<{ value: any; title: string }>;
  onChange(value: string | number): void;
}

export const SettingsSelect: React.FC<Props> = (props) => {
  const { onChange, options, value } = props;

  const { ref, isVisible, setIsVisible } = useVisible(false);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  const handleSelect = (newValue: any) => () => {
    onChange(newValue);
    setIsVisible(false);
  };

  const selectedTitle = options.find(
    (option) => JSON.stringify(option.value) === JSON.stringify(value)
  )?.title;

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
        {options.map((option, index) => (
          <button
            className={b('option', {
              current: JSON.stringify(option.value) === JSON.stringify(value)
            })}
            key={`${JSON.stringify(option.value)}-${index}`}
            onClick={handleSelect(option.value)}
          >
            {`${option.title}`}
          </button>
        ))}
      </div>
    </div>
  );
};

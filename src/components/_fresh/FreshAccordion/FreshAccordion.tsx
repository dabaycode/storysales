import React from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import './FreshAccordion.scss';
import { CustomInput } from 'reactstrap';
import { Icon, Input, SwitchButton } from '@components';
import { FreshSwitchControl } from '@components/_fresh';

const b = block('FreshAccordion');

interface Props {
  title: string;
  icon?: string;
  toggleSwitch?: boolean;
  onChange?(isShowed: boolean): void;
}

export const FreshAccordion: React.FunctionComponent<Props> = (props) => {
  const { children, icon, title, toggleSwitch, onChange } = props;
  const [isShowed, toggle] = React.useState<boolean>(false);

  const handleToggle = React.useCallback(() => {
    toggle(!isShowed);
    if (onChange) {
      onChange(!isShowed);
    }
  }, [isShowed, onChange]);

  return (
    <div className={b()}>
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions */}
      <div
        className={b('header', { noClickable: toggleSwitch, showed: isShowed })}
        onClick={toggleSwitch ? () => { } : handleToggle}
      >
        <div className={b('titleColumn')}>
          {icon && (
            <Icon className={cn(b('icon').toString(), `${b(`icon_${icon}`)}`)} name={icon} />
          )}
          <div className={b('title')}>{title}</div>
        </div>
        {toggleSwitch && (
          <FreshSwitchControl
            className={`${b('switch')}`}
            isChecked={isShowed}
            onToggle={handleToggle}
          />
        )}
      </div>
      <div className={b('body', { showed: isShowed })}>{children}</div>
    </div>
  );
};

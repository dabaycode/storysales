import React from 'react';
import block from 'bem-cn';
import './Accordion.scss';
import { CustomInput } from 'reactstrap';
import { Icon, Input, SwitchButton } from '@components';

const b = block('Accordion');

interface Props {
  title: string;
  icon?: string;
  toggleSwitch?: boolean;
  onChange?(isShowed: boolean): void;
}

export const Accordion: React.FunctionComponent<Props> = (props) => {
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
        className={b('header', { noClickable: toggleSwitch })}
        onClick={toggleSwitch ? () => {} : handleToggle}
      >
        <div className={b('titleColumn')}>
          {icon && <Icon className={b('icon').toString()} name={icon} />}
          <div className={b('title')}>{title}</div>
        </div>
        {toggleSwitch && (
          <CustomInput bsSize="lg" id={`accordion_${title}`} type="switch" onClick={handleToggle} />
        )}
      </div>
      <div className={b('body', { showed: isShowed })}>{children}</div>
    </div>
  );
};

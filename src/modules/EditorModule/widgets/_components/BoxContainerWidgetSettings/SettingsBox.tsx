import React from 'react';
import block from 'bem-cn';
import { SwitchButton } from '@components';
import './SettingsBox.scss';

const b = block('SettingsBox');

interface SettingsBoxGroupProps {
  title: string | React.ReactChild;
}

interface CollapsibleGroupProps extends SettingsBoxGroupProps {
  isCollapse?: boolean;
  onToggle(): void;
}

export class SettingsBox extends React.Component {
  static Group: React.FC<SettingsBoxGroupProps> = (props) => (
    <div className={b('group')}>
      <div className={b('title')}>{props.title}</div>
      <div className={b('groupContent')}>{props.children}</div>
    </div>
  );

  static CollapsibleGroup: React.FC<CollapsibleGroupProps> = (props) => (
    <div className={b('group')}>
      <div className={b('title')}>{props.title}</div>
      <div className={b('groupContent', { collapsed: props.isCollapse })}>{props.children}</div>
    </div>
  );

  static Field: React.FC = ({ children }) => <div className={b('field')}>{children}</div>;

  render() {
    return <div className={b()}>{this.props.children}</div>;
  }
}

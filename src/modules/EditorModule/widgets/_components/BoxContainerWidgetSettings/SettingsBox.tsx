import React from 'react';
import block from 'bem-cn';
import './SettingsBox.scss';

const b = block('SettingsBox');

interface SettingsBoxGroupProps {
  title: string | React.ReactChild;
}

export class SettingsBox extends React.Component {
  static Group: React.FC<SettingsBoxGroupProps> = ({ children, title }) => (
    <div className={b('group')}>
      <div className={b('title')}>{title}</div>
      <div className={b('groupContent')}>{children}</div>
    </div>
  );

  static Field: React.FC = ({ children }) => <div className={b('field')}>{children}</div>;

  render() {
    return <div className={b()}>{this.props.children}</div>;
  }
}

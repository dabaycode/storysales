import React from 'react';
import block from 'bem-cn';
import SimpleBar from 'simplebar-react';
// eslint-disable-next-line import/no-extraneous-dependencies
import 'simplebar/dist/simplebar.min.css';
import './WidgetList.scss';

const b = block('WidgetList');

interface WidgetItemProps {
  onClick?(event: React.MouseEvent<HTMLButtonElement>): void;
}

export const WidgetItem: React.FC<WidgetItemProps> = (props) => {
  const { children, onClick } = props;

  return (
    <button className={b('item')} onClick={onClick}>
      {children}
    </button>
  );
};

interface WidgetListProps {}

export const WidgetList: React.FC<WidgetListProps> = (props) => {
  const { children } = props;

  return (
    <SimpleBar style={{ maxHeight: '100%' }}>
      <div className={b()}>{children}</div>
    </SimpleBar>
  );
};

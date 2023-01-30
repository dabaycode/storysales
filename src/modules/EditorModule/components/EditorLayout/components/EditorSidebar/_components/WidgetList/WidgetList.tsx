import React from 'react';
import block from 'bem-cn';
import SimpleBar from 'simplebar-react';
// eslint-disable-next-line import/no-extraneous-dependencies
import 'simplebar/dist/simplebar.min.css';
import './WidgetList.scss';

const b = block('WidgetList');

interface WidgetItemProps {
  isFilled?: boolean;
  onClick?(event: React.MouseEvent<HTMLButtonElement>): void;
}

export const WidgetItem: React.FC<WidgetItemProps> = (props) => {
  const { children, isFilled, onClick } = props;

  return (
    <button className={b('item', { filled: isFilled })} onClick={onClick}>
      {children}
    </button>
  );
};

export const WidgetList: React.FC = (props) => {
  const { children } = props;

  return (
    <SimpleBar style={{ maxHeight: '100%' }}>
      <div className={b()}>{children}</div>
    </SimpleBar>
  );
};

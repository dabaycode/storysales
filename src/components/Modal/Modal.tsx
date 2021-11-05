import React from 'react';
import block from 'bem-cn';
import OutsideClickHandler from 'react-outside-click-handler';
import './Modal.scss';

const b = block('Modal');

interface Props {
  isOpen: boolean;
  position?: 'left' | 'center' | 'right';
  onClose(): void;
  size?: 'sm' | 'md' | 'lg';
  template?: 'dark' | 'light';
  className?: string;
}

export const ModalTitle: React.FunctionComponent<{ centered?: true }> = (props) => {
  const { centered, children } = props;

  return <div className={b('title', { centered })}>{children}</div>;
};

export const Modal: React.FunctionComponent<Props> = (props) => {
  const {
    isOpen,
    onClose,
    size,
    children,
    position = 'center',
    template = 'dark',
    className
  } = props;

  const handleOutsideClick = () => {
    onClose();
  };

  return (
    <div className={b({ isOpen })}>
      <div className={b('wrapper', { isOpen, position })}>
        <OutsideClickHandler onOutsideClick={handleOutsideClick}>
          <div className={`${b('dialog', { size: size || 'sm', template })} ${className || ''}`}>
            {children}
          </div>
        </OutsideClickHandler>
      </div>
    </div>
  );
};

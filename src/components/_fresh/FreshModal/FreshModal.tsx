import React, { useCallback, useEffect, useRef } from 'react';
import block from 'bem-cn';
import { IconClose } from '@components';
import './FreshModal.scss';

const b = block('FreshModal');

interface FreshModalProps {
  isOpen: boolean;
  position?: 'left' | 'center' | 'right';
  onClose(): void;
  size?: 'sm' | 'md' | 'lg';
  template?: 'dark' | 'light';
  className?: string;
}

export const FreshModalTitle: React.FC<{ centered?: true }> = (props) => {
  const { centered, children } = props;

  return <div className={b('title', { centered })}>{children}</div>;
};

export const FreshModal: React.FC<FreshModalProps> = (props) => {
  const {
    isOpen,
    onClose,
    size,
    children,
    position = 'center',
    template = 'light',
    className
  } = props;

  const modalRef = useRef<HTMLDivElement>(null);

  const handleOutsideClick = useCallback(
    ({ target }: any) => {
      if (isOpen && modalRef.current && !modalRef.current.contains(target)) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('click', handleOutsideClick);

    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  });

  return (
    <div className={b({ isOpen })}>
      <div className={b('wrapper', { isOpen, position })}>
        <div
          className={`${b('dialog', { size: size || 'sm', template })} ${className || ''}`}
          ref={modalRef}
        >
          <button
            aria-label="Close"
            className={b('closeBtn')}
            tabIndex={0}
            onClick={onClose}
            onKeyDown={onClose}
          >
            <IconClose />
          </button>

          {children}
        </div>
      </div>
    </div>
  );
};

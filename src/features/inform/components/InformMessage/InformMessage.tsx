import React, { useEffect, useState, useMemo, useCallback } from 'react';
import block from 'bem-cn';
import { IconClose } from '@components';
import './InformMessage.scss';

interface Props {
  id: number;
  type: string;
  text: string;
  closeMessage(id: number): void;
}

const b = block('InformMessage');

export const InformMessage: React.FunctionComponent<Props> = ({ id, type, text, closeMessage }) => {
  const renderTitle = useCallback(() => {
    switch (type) {
      case 'success':
        return 'Succesfully';
      case 'error':
        return 'Error';
      case 'info':
        return 'Info';
      case 'warn':
        return 'Warning';
      default:
        return type;
    }
  }, [type]);

  const renderIcon = useCallback(() => {
    switch (type) {
      case 'success':
        return (
          <svg
            className={b('icon')}
            fill="none"
            height="24"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12C21 16.971 16.971 21 12 21Z"
              fill="#00CC66"
              fillRule="evenodd"
            />
            <path
              d="M16 10L11 15L8 12"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        );
      case 'error':
        return (
          <svg
            className={b('icon')}
            fill="none"
            height="24"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12C21 16.971 16.971 21 12 21Z"
              fill="#EE2E2E"
              fillRule="evenodd"
            />
            <path
              d="M14.8299 9.16992L9.16992 14.8299"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
            <path
              d="M14.8299 14.8299L9.16992 9.16992"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        );
      case 'info':
        return (
          <svg
            className={b('icon')}
            fill="none"
            height="24"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M12 3C16.971 3 21 7.029 21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3Z"
              fill="#4468F9"
              fillRule="evenodd"
            />
            <path
              d="M12 12.5V7.5"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
            <path
              d="M11.999 16C11.861 16 11.749 16.112 11.75 16.25C11.75 16.388 11.862 16.5 12 16.5C12.138 16.5 12.25 16.388 12.25 16.25C12.25 16.112 12.138 16 11.999 16"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        );
      case 'warn':
        return (
          <svg
            className={b('icon')}
            fill="none"
            height="24"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M12 3C16.971 3 21 7.029 21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3Z"
              fill="#FA7045"
              fillRule="evenodd"
            />
            <path
              d="M12 12.5V7.5"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
            <path
              d="M11.999 16C11.861 16 11.749 16.112 11.75 16.25C11.75 16.388 11.862 16.5 12 16.5C12.138 16.5 12.25 16.388 12.25 16.25C12.25 16.112 12.138 16 11.999 16"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        );
      default:
        return type;
    }
  }, [type]);

  return (
    <article className={b({ type })}>
      <button
        aria-label="Close"
        className={b('closeBtn')}
        tabIndex={0}
        onClick={() => closeMessage(id)}
        onKeyDown={() => closeMessage(id)}
      >
        <IconClose />
      </button>

      <section className={b('titleContainer')}>
        {renderIcon()}
        <p className={b('title')}>{renderTitle()}</p>
      </section>

      <p className={b('text')}>{text}</p>
    </article>
  );
};

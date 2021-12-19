import React, { useCallback } from 'react';
import block from 'bem-cn';
import {
  IconClose,
  IconInfoInformation,
  IconInfoError,
  IconInfoSuccess,
  IconInfoWarning
} from '@components';
import './InformMessage.scss';

interface Props {
  id: string;
  type: string;
  text: string;
  progress?: number;
  closeMessage(id: string): void;
}

const b = block('InformMessage');

export const InformMessage: React.FunctionComponent<Props> = ({
  id,
  type,
  text,
  progress = 0,
  closeMessage
}) => {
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
      case 'progress':
        return 'File uploading';
      default:
        return type;
    }
  }, [type]);

  const renderIcon = useCallback(() => {
    switch (type) {
      case 'success':
        return <IconInfoSuccess className={b('icon')} />;
      case 'error':
        return <IconInfoError className={b('icon')} />;
      case 'info':
        return <IconInfoInformation className={b('icon')} />;
      case 'progress':
        return <IconInfoInformation className={b('icon')} />;
      case 'warn':
        return <IconInfoWarning className={b('icon')} />;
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

      <p className={b('text', { marginBottom: type === 'progress' })}>{text}</p>

      {type === 'progress' && (
        <>
          <p className={b('text', { small: true })}>{`${progress}%`}</p>
          <div className={b('progressBar')}>
            <span
              className={b('progressBarLine')}
              style={{
                width: `${progress}%`
              }}
            />
          </div>
        </>
      )}
    </article>
  );
};

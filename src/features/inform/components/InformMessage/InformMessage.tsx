import React, { useCallback } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import {
  IconClose,
  IconInfoInformation,
  IconInfoError,
  IconInfoSuccess,
  IconInfoWarning,
  Icon
} from '@components';
import { FreshButton } from '@components/_fresh';
import './InformMessage.scss';

interface Props {
  id: string;
  type: string;
  text: string;
  progress?: number;
  closeMessage: (id: string) => void;
  action?: {
    text: string;
    icon: string;
    link: string;
  };
}

const b = block('InformMessage');

export const InformMessage: React.FunctionComponent<Props> = ({
  id,
  type,
  text,
  progress = 0,
  action,
  closeMessage
}) => {
  const { t } = useTranslation();

  const history = useHistory();

  const renderTitle = useCallback(() => {
    switch (type) {
      case 'success':
        return t('notification.types.success');
      case 'error':
        return t('notification.types.error');
      case 'info':
        return t('notification.types.info');
      case 'warn':
        return t('notification.types.warn');
      case 'progress':
        return t('notification.types.progressUploading');
      case 'need-action':
        return t('notification.types.needAction');
      case 'dont-have-access':
        return t('notification.types.dontHaveAccess');
      default:
        return type;
    }
  }, [t, type]);

  const renderIcon = useCallback(() => {
    switch (type) {
      case 'success':
        return <IconInfoSuccess className={b('icon').toString()} />;
      case 'error':
        return <IconInfoError className={b('icon').toString()} />;
      case 'info':
        return <IconInfoInformation className={b('icon').toString()} />;
      case 'progress':
        return <IconInfoInformation className={b('icon').toString()} />;
      case 'warn':
        return <IconInfoWarning className={b('icon').toString()} />;
      case 'need-action':
        return <IconInfoWarning className={b('icon').toString()} />;
      case 'dont-have-access':
        return <IconInfoWarning className={b('icon').toString()} />;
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

      <p className={b('text', { marginBottom: type === 'progress' || !!action })}>{text}</p>

      {action && (
        <FreshButton
          leftIcon={<Icon name={action.icon} />}
          size="md"
          text={action.text}
          onClick={() => {
            history?.push(action.link);
            closeMessage(id);
          }}
        />
      )}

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

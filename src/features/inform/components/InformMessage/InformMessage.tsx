import React, { useCallback, useRef } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import { Message, MessageTypes } from '@features/inform/types';
import QRCode from 'react-qr-code';
import { useAppDispatch } from '@store';
import { productsSlice } from '@features/products/productsSlice';
import {
  IconClose,
  IconInfoInformation,
  IconInfoError,
  IconInfoSuccess,
  IconInfoWarning,
  Icon
} from '@components';
import { FreshButton, FreshLinkOutput } from '@components/_fresh';
import './InformMessage.scss';

interface Props extends Message {
  id: string;
  closeMessage: (id: string) => void;
}

const b = block('InformMessage');

export const InformMessage: React.FC<Props> = ({
  id,
  type,
  text,
  progress = 0,
  action,
  shareLink,
  closeMessage
}) => {
  const { t } = useTranslation();

  const history = useHistory();
  const dispatch = useAppDispatch();

  const renderTitle = useCallback(() => {
    switch (type) {
      case MessageTypes.SUCCESS:
        return t('notification.types.success');
      case MessageTypes.SHARE:
        return t('notification.types.share');
      case MessageTypes.ERROR:
        return t('notification.types.error');
      case MessageTypes.INFO:
        return t('notification.types.info');
      case MessageTypes.WARN:
        return t('notification.types.warn');
      case MessageTypes.PROGRESS:
        return t('notification.types.progressUploading');
      case MessageTypes.NEED_ACTION:
        return t('notification.types.needAction');
      case MessageTypes.DONT_HAVE_ACCESS:
        return t('notification.types.dontHaveAccess');
      default:
        return type;
    }
  }, [t, type]);

  const renderIcon = useCallback(() => {
    switch (type) {
      case MessageTypes.SUCCESS:
        return <IconInfoSuccess className={b('icon').toString()} />;
      case MessageTypes.SHARE:
        return <IconInfoSuccess className={b('icon').toString()} />;
      case MessageTypes.ERROR:
        return <IconInfoError className={b('icon').toString()} />;
      case MessageTypes.INFO:
        return <IconInfoInformation className={b('icon').toString()} />;
      case MessageTypes.PROGRESS:
        return <IconInfoInformation className={b('icon').toString()} />;
      case MessageTypes.WARN:
        return <IconInfoWarning className={b('icon').toString()} />;
      case MessageTypes.NEED_ACTION:
        return <IconInfoWarning className={b('icon').toString()} />;
      case MessageTypes.DONT_HAVE_ACCESS:
        return <IconInfoWarning className={b('icon').toString()} />;
      default:
        return type;
    }
  }, [type]);

  const qrCodeRef = useRef(null);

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

      <section
        className={b('titleContainer', {
          marginBottom: type === MessageTypes.SHARE
        })}
      >
        {renderIcon()}
        <p className={b('title')}>{renderTitle()}</p>
      </section>

      {type === MessageTypes.SHARE && shareLink && (
        <div className={b('shareContainer')}>
          <FreshLinkOutput className={b('link').toString()} value={shareLink} />

          <p className={b('desc')}>{t('dashboard.modals.share.desc')}</p>

          <div className={b('qrContainer')}>
            <div className={b('qrWrapper')}>
              <QRCode ref={qrCodeRef} size={172} value={shareLink} />
            </div>
          </div>

          <FreshButton
            leftIcon={<Icon className={b('btnIcon').toString()} name="play" />}
            text={t('dashboard.modals.share.preview')}
            onClick={() => {
              window.open(shareLink, '_blank');
            }}
          />
        </div>
      )}

      {text && (
        <p className={b('text', { marginBottom: type === MessageTypes.PROGRESS || !!action })}>
          {text}
        </p>
      )}

      {action && (
        <FreshButton
          leftIcon={action.icon ? <Icon name={action.icon} /> : undefined}
          size="md"
          text={action.text}
          onClick={() => {
            if (action.link === '/account/plans') {
              dispatch(productsSlice.actions.setPlansModalType('update'));
            } else if (action.isExternal) {
              window.open(action.link, '_blank');
            } else {
              history?.push(action.link);
            }

            closeMessage(id);
          }}
        />
      )}

      {type === MessageTypes.PROGRESS && (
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

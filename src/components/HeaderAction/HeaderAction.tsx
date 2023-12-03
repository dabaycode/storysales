import React from 'react';
import block from 'bem-cn';
import { useHistory } from 'react-router-dom';
import { FreshButton } from '@components/_fresh';
import { IconWarningCircleFresh } from '@components/Icon';
import './HeaderAction.scss';

interface HeaderActionProps {
  text: string;
  actionText: string;
  actionLink: string;
  isExternal?: boolean;
}

const b = block('HeaderAction');

export const HeaderAction: React.FC<HeaderActionProps> = ({
  text,
  actionLink,
  actionText,
  isExternal
}) => {
  const history = useHistory();

  return (
    <div className={b()}>
      <div className={b('message')}>
        <IconWarningCircleFresh className={b('icon')} />
        <p className={b('text')}>{text}</p>
      </div>
      <FreshButton
        size="sm"
        text={actionText}
        onClick={() => {
          if (isExternal) {
            window.open(actionLink, '_blank');
          } else {
            history.push(actionLink);
          }
        }}
      />
    </div>
  );
};

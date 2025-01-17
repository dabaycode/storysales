import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { useGetUserSubscription } from '@hooks';
import { IconInfoSuccess } from '@components/Icon';
import IconCircleFire from '@components/Icon/icons/icon-circle-fire';
import './HeaderSubscription.scss';
import { shortNumber, shortNumberWithComma } from '@utils';

const b = block('HeaderSubscription');

export const HeaderSubscription: React.FC = () => {
  const userSubcription = useGetUserSubscription();
  const { t } = useTranslation();

  const getIcon = () => {
    if (userSubcription.mauLimit && userSubcription.mauUsage > userSubcription.mauLimit) {
      return <IconCircleFire />;
    }

    return <IconInfoSuccess />;
  };

  return (
    <div className={b()}>
      {getIcon()}

      <div className={b('container')}>
        <p className={b('mau')}>
          {shortNumberWithComma(userSubcription.mauUsage)}/
          {userSubcription.mauLimit ? shortNumber(userSubcription.mauLimit) : '∞'}{' '}
          {t('dashboard.usage.mau')}
        </p>

        {userSubcription.mauLimit > 0 && (
          <div className={b('progress')}>
            <div
              className={b('progressBar')}
              style={{
                width: `${(userSubcription.mauUsage / userSubcription.mauLimit) * 100}%`
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

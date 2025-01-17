import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import './MauCounter.scss';
import { FreshButton } from '@components/_fresh';
import { Icon } from '@components';
import { shortNumber } from '@utils';

const b = block('MauCounter');

interface MauCounterProps {
  mau: number;
  mauLimit: number;
  month: number;
  onUpgradeClick?: () => void;
}

export const MauCounter: React.FC<MauCounterProps> = ({ mau, mauLimit, month, onUpgradeClick }) => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <div className={b('container')}>
        <p className={b('mau')}>
          {shortNumber(mau)}/{mauLimit ? shortNumber(mauLimit) : '∞'} {t('dashboard.usage.mau')}
        </p>
        <div className={b('progress')}>
          <div
            className={b('progressBar')}
            style={{
              width: `${(mauLimit ? mau / mauLimit : 0) * 100}%`
            }}
          />
        </div>
        <p className={b('month')}>
          {t(`monthes.${month}`)} {`${Math.round((mauLimit ? mau / mauLimit : 0) * 100)}%`}
        </p>
      </div>
      {onUpgradeClick && (
        <FreshButton
          leftIcon={<Icon name="upgrade-arrow" variant="icons" />}
          size="sm"
          text={t('plans.upgrade')}
          onClick={onUpgradeClick}
        />
      )}
    </div>
  );
};

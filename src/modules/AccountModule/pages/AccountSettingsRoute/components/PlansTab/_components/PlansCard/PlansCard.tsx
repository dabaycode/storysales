import React, { FC } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { IconCheckArrow } from '@components';
import { FreshButton } from '@components/_fresh';
import './PlansCard.scss';

const b = block('PlansCard');

interface PlansCardProps {
  title: string;
  desc: string;
  showMode: 'monthly' | 'yearly';
  prices: {
    monthly: number;
    yearly: number;
  };
  features: string[];
}

export const PlansCard: FC<PlansCardProps> = ({ title, desc, showMode, prices, features }) => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <div className={b('title')}>{title}</div>
      <div className={b('desc')}>{desc}</div>
      <div className={b('prices')}>
        <div className={b('price')}>
          <div className={b('priceValue')}>
            {prices[showMode]}$ / {t('plans.month')}
          </div>
          {showMode === 'yearly' && <p className={b('priceDesc')}>{t('plans.priceForAnnual')}</p>}
        </div>
      </div>
      <div className={b('buttonContainer')}>
        <FreshButton
          className={b('button').toString()}
          size="md"
          text={t('plans.startFreeTrial')}
          type="submit"
        />
        <p className={b('buttonDesc')}>{t('plans.trialPeriod')}</p>
      </div>

      <div className={b('features')}>
        <p className={b('featuresTitle')}>{t('plans.keyFeatures')}</p>

        <div className={b('featuresList')}>
          {features.map((feature) => (
            <div className={b('feature')} key={feature}>
              <IconCheckArrow className={b('featureIcon').toString()} />
              <p className={b('featureTitle')}>{feature}</p>
            </div>
          ))}
        </div>
      </div>

      <a className={b('link')}>{t('plans.viewAllFeatures')}</a>
    </div>
  );
};

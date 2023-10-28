import React, { useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { FreshButton } from '@components/_fresh';
import { IconSwitch } from '@components';
import './PlansTab.scss';
import { PlansCard } from './_components/PlansCard';

const b = block('PlansTab');
const s = block('GroupSettingsTab');

export const PlansTab: React.FC = () => {
  const { t } = useTranslation();

  const [showMode, setShowMode] = useState<'monthly' | 'yearly'>('yearly');

  const plans = [
    {
      title: t('plans.indie'),
      desc: t('plans.indieDesc'),
      prices: {
        monthly: 58,
        yearly: 49
      },
      features: [
        t('plans.features.supportSdk'),
        t('plans.features.storiesEditor'),
        t('plans.features.basicWidgets'),
        t('plans.features.templatesForStories'),
        t('plans.features.basicAnalytics'),
        t('plans.features.oneSeat')
      ]
    },
    {
      title: t('plans.startup'),
      desc: t('plans.startupDesc'),
      prices: {
        monthly: 88,
        yearly: 79
      },
      features: [
        t('plans.features.allFeaturesFromIndie'),
        t('plans.features.onboardingEditor'),
        t('plans.features.interactiveWidgets'),
        t('plans.features.allTemplates'),
        t('plans.features.supportLocalizations'),
        t('plans.features.twoSeats')
      ]
    },
    {
      title: t('plans.business'),
      desc: t('plans.businessDesc'),
      prices: {
        monthly: 108,
        yearly: 99
      },
      features: [
        t('plans.features.allFeaturesFromStartup'),
        t('plans.features.fullAnalytics'),
        t('plans.features.fiveSeats'),
        t('plans.features.shopWidgets'),
        t('plans.features.integrationsWithCrm'),
        t('plans.features.videoWidgetsForSite')
      ]
    }
  ];

  return (
    <div>
      <div className={b('header')}>
        <h1 className={s('formHeaderTitle')}>{t('plans.title')}</h1>
        <FreshButton
          leftIcon={<IconSwitch />}
          size="md"
          text={showMode === 'monthly' ? t('plans.switchToAnnual') : t('plans.switchToMonthly')}
          type="submit"
          onClick={() => setShowMode(showMode === 'monthly' ? 'yearly' : 'monthly')}
        />
        {showMode === 'monthly' && <p className={b('headerDesc')}>{t('plans.save20')}</p>}
      </div>
      <div className={b('desc')}>{t('plans.desc')}</div>
      <div className={b('cards')}>
        {plans.map((plan, index) => (
          <PlansCard key={`plan-${index}`} {...plan} showMode={showMode} />
        ))}
      </div>

      <div className={b('plansDesc')}>
        <p className={b('plansDescText')}>{t('plans.activateDesc')}</p>
        <p className={b('plansDescText')}>{t('plans.processDesc')}</p>
        <p className={b('plansDescText')}>{t('plans.limitsDesc')}</p>
      </div>
    </div>
  );
};

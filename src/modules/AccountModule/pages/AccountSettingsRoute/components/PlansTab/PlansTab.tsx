import React, { useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { FreshButton } from '@components/_fresh';
import { IconSwitch } from '@components';
import { PlansCards } from '../PlansCards';
import './PlansTab.scss';

const b = block('PlansTab');
const s = block('GroupSettingsTab');

export const PlansTab: React.FC = () => {
  const { t } = useTranslation();

  const [showMode, setShowMode] = useState<'monthly' | 'yearly'>('yearly');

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

      <PlansCards showMode={showMode} />

      <div className={b('plansDesc')}>
        <p className={b('plansDescText')}>{t('plans.activateDesc')}</p>
        <p className={b('plansDescText')}>{t('plans.processDesc')}</p>
        <p className={b('plansDescText')}>{t('plans.limitsDesc')}</p>
      </div>
    </div>
  );
};

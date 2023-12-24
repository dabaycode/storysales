import React from 'react';
import block from 'bem-cn';
import './PlansModal.scss';
import { useTranslation } from 'react-i18next';
import { FreshButton, FreshModal } from '@components/_fresh';
import { IconSwitch } from '@components';
import { PlansCards } from '../PlansCards';

interface PlansModalProps {
  isOpen: boolean;
  onClose?(): void;
}

export const PlansModal: React.FC<PlansModalProps> = ({ isOpen, onClose }) => {
  const b = block('PlansModal');

  const { t } = useTranslation();

  const [showMode, setShowMode] = React.useState<'monthly' | 'yearly'>('yearly');

  return (
    <FreshModal isOpen={isOpen} size="lg" onClose={onClose}>
      <div className={b()}>
        <div className={b('header')}>
          <p className={b('title')}>{t('dashboard.modals.plans.title')}</p>
          <p className={b('desc')}>{t('dashboard.modals.plans.desc')}</p>
          <div className={b('switch')}>
            <FreshButton
              color="transparent-grey"
              leftIcon={<IconSwitch className={b('switchIcon')} />}
              size="sm"
              text={showMode === 'monthly' ? t('plans.switchToAnnual') : t('plans.switchToMonthly')}
              type="submit"
              onClick={() => setShowMode(showMode === 'monthly' ? 'yearly' : 'monthly')}
            />
            <p className={b('switchDesc')}>{t('plans.save20')}</p>
          </div>
        </div>
        <PlansCards showMode={showMode} />
      </div>
    </FreshModal>
  );
};

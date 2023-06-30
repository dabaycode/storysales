import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { IconGlobe, IconLink } from '@components/Icon';
import { copyToClipboard } from '@utils';
import { FreshButton } from '../FreshButton';
import './FreshLinkOutput.scss';

type FreshInputPropsType = {
  className?: string;
  value: string;
};

const b = block('FreshLinkOutput');

export const FreshLinkOutput: React.FC<FreshInputPropsType> = ({ className, value }) => {
  const { t } = useTranslation();

  return (
    <div className={`${b().toString()} ${className ?? ''}`}>
      <div className={b('output')}>
        <IconGlobe className={b('icon')} />
        <div className={b('outputValue')}>{value}</div>
        <FreshButton
          className={b('btn')}
          leftIcon={<IconLink />}
          size="sm"
          text={t('dashboard.groups.copyLink')}
          onClick={() => copyToClipboard(value)}
        />
      </div>
    </div>
  );
};

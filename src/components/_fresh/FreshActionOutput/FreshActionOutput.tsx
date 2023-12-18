import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { FormGroup, FormLabel } from '@components';
import './FreshActionOutput.scss';

const b = block('FreshActionOutput');

interface Props {
  value: string;
  description?: string;
  label?: string;
  theme?: 'light' | 'dark' | 'transparent';
  className?: string;
  actionText?: string;
  action?: () => void;
}

export const FreshActionOutput: React.FunctionComponent<Props> = ({
  value,
  label,
  theme = 'light',
  description,
  className,
  actionText,
  action
}) => {
  const { t } = useTranslation();

  return (
    <FormGroup className={className}>
      {label && (
        <FormLabel color={theme === 'light' || theme === 'transparent' ? 'black' : 'white'} isBlack>
          {label}
        </FormLabel>
      )}

      <div className={b()}>
        <div className={b('valueContainer')}>
          <p className={b('value')}>{value}</p>
          {description && <p className={b('description')}>{description}</p>}
        </div>
        {actionText && action && (
          <button className={b('action')} onClick={action}>
            {actionText}
          </button>
        )}
      </div>
    </FormGroup>
  );
};

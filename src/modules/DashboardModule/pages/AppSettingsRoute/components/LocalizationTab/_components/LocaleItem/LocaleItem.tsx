import React from 'react';
import block from 'bem-cn';
import { IconActionsFresh } from '@components/Icon';

import './LocaleItem.scss';

const b = block('LocaleItem');

export type LocaleType = {
  name: string;
  icon: string;
  shortName: string;
};

interface Props {
  localeItem: LocaleType;
  isDefault: boolean;
}

export const LocaleItem: React.FC<Props> = ({ localeItem, isDefault }) => (
  <div className={b()}>
    <div className={b('icon')} dangerouslySetInnerHTML={{ __html: localeItem.icon }} />
    <p className={b('title')}>{localeItem.name}</p>
    {isDefault && <div className={b('defaultLabel')}>Default</div>}
    <button className={b('actions')}>
      <IconActionsFresh />
    </button>
  </div>
);

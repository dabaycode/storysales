import React from 'react';
import block from 'bem-cn';
import { LocaleItem, LocaleType } from '../LocaleItem/LocaleItem';

import './LocaleItemGroup.scss';

const b = block('LocaleItemGroup');

interface Props {
  locales: LocaleType[];
}

export const LocaleItemGroup: React.FC<Props> = ({ locales }) => (
  <div className={b()}>
    {locales.map((item) => (
      <LocaleItem isDefault={item.shortName === 'en'} localeItem={item} />
    ))}
  </div>
);

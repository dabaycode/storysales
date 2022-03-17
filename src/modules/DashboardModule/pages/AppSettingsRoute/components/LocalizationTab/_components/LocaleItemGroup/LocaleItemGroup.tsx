import React from 'react';
import block from 'bem-cn';
import { LocaleItem, LocaleType } from '../LocaleItem/LocaleItem';
import { LocaleAdd } from '../LocaleAdd/LocaleAdd';

import './LocaleItemGroup.scss';

const b = block('LocaleItemGroup');

interface Props {
  defaultLang: string;
  isDeleteAvailable: boolean;
  locales: LocaleType[];
  appLocales: LocaleType[];
  onAddLocale: (locale: LocaleType) => void;
  onDeleteLocale: (localeShortName: string) => void;
  onMakeDefault: (localeShortName: string) => void;
}

export const LocaleItemGroup: React.FC<Props> = ({
  locales,
  appLocales,
  defaultLang,
  isDeleteAvailable,
  onAddLocale,
  onDeleteLocale,
  onMakeDefault
}) => (
  <div className={b()}>
    {appLocales.map((item) => (
      <LocaleItem
        isDefault={item.shortName === defaultLang}
        isDeleteAvailable={isDeleteAvailable}
        localeItem={item}
        onDeleteLocale={onDeleteLocale}
        onMakeDefault={onMakeDefault}
      />
    ))}

    <LocaleAdd locales={locales} onLocaleClick={onAddLocale} />
  </div>
);

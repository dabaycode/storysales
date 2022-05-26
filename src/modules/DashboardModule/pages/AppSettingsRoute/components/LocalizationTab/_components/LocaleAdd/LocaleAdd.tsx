import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { IconAddPlus } from '@components';
import { useVisible } from '@hooks';
import { LocaleItem, LocaleType } from '../LocaleItem/LocaleItem';

import './LocaleAdd.scss';

const b = block('LocaleAdd');

interface Props {
  locales: LocaleType[];
  onLocaleClick: (locale: LocaleType) => void;
}

export const LocaleAdd: React.FC<Props> = ({ locales, onLocaleClick }) => {
  const { ref, isVisible, setIsVisible } = useVisible(false);

  const { t } = useTranslation();

  const addLocale = (item: LocaleType) => {
    onLocaleClick(item);
    setIsVisible(false);
  };

  return (
    <div className={b()}>
      <button
        className={b('btn', { active: isVisible })}
        onClick={(e) => {
          e.preventDefault();
          setIsVisible(!isVisible);
        }}
      >
        <span className={b('addIconWrapper')}>
          <IconAddPlus className={b('addIcon').toString()} />
        </span>
        {t('dashboard.apps.localizations.add')}
      </button>

      {isVisible && (
        <div className={b('localesList')} ref={ref}>
          {locales.map((item) => (
            <a
              className={b('localesListItem')}
              key={`locale-list-${item.shortName}`}
              role="button"
              tabIndex={0}
              onClick={() => addLocale(item)}
              onKeyDown={() => addLocale(item)}
            >
              <div
                className={b('localesListItemIcon')}
                dangerouslySetInnerHTML={{ __html: item.icon }}
              />
              <span className={b('localesListItemTitle')}>{item.name}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

import React, { memo, useEffect, useMemo } from 'react';
import block from 'bem-cn';
import './LocaleSelector.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams, Link } from 'react-router-dom';
import { appsManagerSlice } from '@features';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Drop } from '@custom';
import { Icon, IconExtLink, IconCheckDown } from '@components';

const b = block('LocaleSelector');

interface Props {
  theme?: 'light' | 'dark';
  isRight?: boolean;
}

export const LocaleSelector: React.FC<Props> = memo(({ theme = 'dark', isRight }) => {
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ groupId: string; appId: string }>();
  const app = useSelector((store: RootState) => store.appManager);

  const { t } = useTranslation();

  const handleChange = (shortName: string) => {
    dispatch(appsManagerSlice.actions.setCurrentLocale(shortName));
  };

  const currentLocale = useMemo(() => {
    if (app.locales) {
      return app.locales.find((item: any) => item.shortName === app.currentLocale);
    }

    return null;
  }, [app]);

  useEffect(() => {
    axios.defaults.headers.common['Accept-Language'] = currentLocale?.shortName || 'en';
  }, [currentLocale]);

  const control = (
    <div className={b('btn', { theme })}>
      <div
        className={b('icon')}
        dangerouslySetInnerHTML={{ __html: currentLocale?.icon as string }}
      />
      <p className={b('title', { theme })}>{currentLocale?.name}</p>

      <Icon className={b('chevron').toString()} name="chevron-down-fresh" variant="icons" />
    </div>
  );

  if (currentLocale) {
    return (
      <div className={b()}>
        <Drop control={control} isRight={isRight}>
          <div className={b('menu')}>
            <Link className={b('menuManage')} to={`/dashboard/${appId}/settings/Localization`}>
              <p className={b('menuExtLink')}>{t('dashboard.header.manageLocalization')}</p>
              <IconExtLink className={b('menuExtIcon').toString()} />
            </Link>

            <div className={b('menuContent')}>
              {app.appLocalization?.languages?.map((item: any) => (
                <div
                  className={b('menuItem')}
                  key={`menuLocale-${item.shortName}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleChange(item.shortName)}
                  onKeyDown={() => handleChange(item.shortName)}
                >
                  <div
                    className={b('icon')}
                    dangerouslySetInnerHTML={{ __html: item.icon as string }}
                  />
                  <p className={b('menuItemTitle')}>{item.name}</p>

                  {currentLocale.shortName === item.shortName && (
                    <IconCheckDown className={b('checkIcon').toString()} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Drop>
      </div>
    );
  }

  return null;
});

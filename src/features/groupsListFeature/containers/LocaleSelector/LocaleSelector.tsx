import React, { useEffect, useCallback, useMemo } from 'react';
import block from 'bem-cn';
import './LocaleSelector.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import { appsManagerSlice } from '@features';
import axios from 'axios';
import { Drop } from '@custom';
import { Icon, IconExtLink, IconCheckDown } from '@components';

const b = block('LocaleSelector');

interface Props {
  onChange(groupId: string): void;
}

export const LocaleSelector: React.FC<Props> = ({ onChange }) => {
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ groupId: string; appId: string }>();
  const app = useSelector((store: RootState) => store.appManager);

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
    axios.defaults.headers.common['Accept-Language'] = currentLocale?.shortName;
  }, [currentLocale]);

  const control = (
    <div className={b('btn')}>
      <div
        className={b('icon')}
        dangerouslySetInnerHTML={{ __html: currentLocale?.icon as string }}
      />
      <p className={b('title')}>{currentLocale?.name}</p>

      <Icon className={b('chevron').toString()} name="chevron-down-fresh" variant="icons" />
    </div>
  );

  if (currentLocale) {
    return (
      <div className={b()}>
        <Drop control={control}>
          <div className={b('menu')}>
            <a
              className={b('menuManage')}
              href={`/dashboard/${appId}/settings/Localization`}
              rel="noreferrer"
              target="_blank"
            >
              <p className={b('menuExtLink')}>Manage localization</p>
              <IconExtLink className={b('menuExtIcon')} />
            </a>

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
                    <IconCheckDown className={b('checkIcon')} />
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
};

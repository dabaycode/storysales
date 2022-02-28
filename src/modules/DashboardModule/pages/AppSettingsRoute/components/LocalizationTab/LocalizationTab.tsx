import React, { useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { FreshButton } from '@components/fresh';
import { IconSaveFresh } from '@components';
import { RootState, useAppDispatch } from '../../../../../../store';
import { LocaleItemGroup } from './_components';

import './LocalizationTab.scss';

const b = block('LocalizationTab');
const s = block('SettingsTab');

export const LocalizationTab = () => {
  const handleSubmit = () => {};

  const appState = useSelector((state: RootState) => state);
  const app = appState.appManager;
  const dispatch = useAppDispatch();

  // useEffect(() => {

  // }, []);

  return (
    <form onSubmit={handleSubmit}>
      <div className={s('formHeader')}>
        <div className={s('formHeaderContent')}>
          <h1 className={s('formHeaderTitle')}>Localizations</h1>
        </div>

        <FreshButton leftIcon={IconSaveFresh} size="md" text="Save settings" type="submit" />
      </div>

      <div className={b('languages')}>
        <p className={b('languagesTitle')}>Stories and groud stories localizations</p>

        {app.locales && <LocaleItemGroup locales={app.locales} />}
      </div>
    </form>
  );
};

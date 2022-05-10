import React, { useEffect, useCallback, Suspense } from 'react';
import { useAppDispatch } from '@store';
import { userSlice } from '@features';
import i18n from 'i18next';

export const LocaleWrapper: React.FunctionComponent = (props) => {
  const { children } = props;

  const dispatch = useAppDispatch();

  const setLocale = useCallback(
    (locale: string) => {
      dispatch(userSlice.actions.setUserLocale(locale));
    },
    [dispatch]
  );

  useEffect(() => {
    i18n.on('languageChanged', (lng) => {
      setLocale(lng);
    });
  }, [setLocale]);

  return <Suspense fallback={null}>{children}</Suspense>;
};

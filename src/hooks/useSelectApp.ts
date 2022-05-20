import { appsManagerSlice } from '@features';
import { RootState, useAppDispatch } from '@store';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

export const useSelectApp = (appId?: string) => {
  const appsState = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();
  const history = useHistory();

  useEffect(() => {
    const currentApp = appId ? appsState.appsList.find((app) => app.id === appId) : null;

    if (appId && currentApp && !appsState.current) {
      dispatch(
        appsManagerSlice.actions.selectApp({
          id: appId,
          name: currentApp.name,
          sdkToken: currentApp.sdkToken,
          iosAppId: currentApp.iosAppId as string,
          androidAppId: currentApp.androidAppId as string,
          settings: currentApp.settings,
          settingAndroid: currentApp.settingAndroid,
          settingIos: currentApp.settingIos,
          share: currentApp.share,
          appLocalization: currentApp.appLocalization
        })
      );
    }

    // else if (appsState.status === 'loaded') {
    //   history.push('/dashboard');
    // }
  }, [appsState, dispatch, appId, history]);
};

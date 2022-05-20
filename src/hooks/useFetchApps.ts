import { useEffect } from 'react';
import { fetchGetApps, fetchGetLocales } from '@features';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';

export const useFetchApps = () => {
  const appsState = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (appsState.status === 'idle') {
      dispatch(fetchGetLocales()).then(() => {
        dispatch(fetchGetApps());
      });
    }
  }, [dispatch, appsState.status]);
};

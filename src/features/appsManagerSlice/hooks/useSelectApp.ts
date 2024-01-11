import { fetchGetApp } from '@features';
import { useAppDispatch } from '@store';
import { useEffect } from 'react';
import { useHistory } from 'react-router-dom';

export const useSelectApp = (appId?: string) => {
  const dispatch = useAppDispatch();
  const history = useHistory();

  useEffect(() => {
    if (appId) {
      dispatch(fetchGetApp({ appId }));
    }
  }, [dispatch, appId, history]);
};

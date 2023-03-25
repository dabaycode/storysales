import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { usePrevious } from '@hooks';
import { fetchGetStories } from '../storiesSlice';

export const useFetchStories = (appId: string, groupId: string, stopFetching?: boolean) => {
  const dispatch = useAppDispatch();
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);
  const storiesStatus = useSelector((store: RootState) => store.stories.status);
  const prevLocale = usePrevious(currentLocale);

  useEffect(() => {
    if (
      (appId && groupId && storiesStatus !== 'pending' && !stopFetching) ||
      (currentLocale && prevLocale && currentLocale !== prevLocale)
    ) {
      console.log('fetchGetStories');

      dispatch(fetchGetStories({ appId, groupId }));
    }
  }, [groupId, dispatch, appId, currentLocale, prevLocale, stopFetching]);
};

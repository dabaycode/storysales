import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { usePrevious } from '@hooks';
import { fetchGetStories, storiesSlice } from '../storiesSlice';

export const useFetchStories = (appId: string, groupId: string, stopFetching?: boolean) => {
  const dispatch = useAppDispatch();
  const app = useSelector((store: RootState) => store.appManager);
  const stories = useSelector((store: RootState) => store.stories);
  const currentLocale = app.currentLocale;
  const prevLocale = usePrevious(currentLocale);

  useEffect(() => {
    if (
      (appId && groupId && stories.status !== 'pending' && !stopFetching) ||
      (currentLocale && prevLocale && currentLocale !== prevLocale)
    ) {
      dispatch(fetchGetStories({ appId, groupId }));
    }
  }, [groupId, dispatch, appId, currentLocale, prevLocale, stopFetching]);
};

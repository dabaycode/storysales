import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { usePrevious } from '@hooks';
import { fetchGetStories } from '../storiesSlice';

export const useFetchStories = (appId: string, stopFetching?: boolean) => {
  const dispatch = useAppDispatch();

  const app = useSelector((store: RootState) => store.appManager);
  const groups = useSelector((store: RootState) => store.groups);
  const stories = useSelector((store: RootState) => store.stories);

  const currentLocale = app.currentLocale;
  const prevLocale = usePrevious(currentLocale);

  useEffect(() => {
    if (
      (appId && groups.current && stories.status !== 'pending' && !stopFetching) ||
      (currentLocale && prevLocale && currentLocale !== prevLocale)
    ) {
      dispatch(fetchGetStories({ appId, groupId: groups.current as string }));
    }
  }, [groups.current, dispatch, currentLocale, prevLocale]);
};

import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { fetchGetStories } from '../storiesSlice';

type PageParams = { appId: string; groupId: string };

export function useFetchStories() {
  const dispatch = useAppDispatch();
  const { appId, groupId } = useParams<PageParams>();
  const app = useSelector((store: RootState) => store.appManager);

  useEffect(() => {
    if (appId && groupId) {
      dispatch(fetchGetStories({ appId, groupId }));
    }
  }, [appId, groupId, dispatch, app.currentLocale]);
}

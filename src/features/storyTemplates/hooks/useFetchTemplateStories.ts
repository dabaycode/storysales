import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { usePrevious } from '@hooks';
import { fetchGetTemplateStories } from '../templateStoriesSlice';

export const useFetchTemplateStories = (templateId: string, stopFetching?: boolean) => {
  const dispatch = useAppDispatch();
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);
  const storiesStatus = useSelector((store: RootState) => store.templateStories.status);
  const templatesStatus = useSelector((store: RootState) => store.templates.status);
  const prevLocale = usePrevious(currentLocale);

  useEffect(() => {
    if (
      (templatesStatus === 'loaded' && storiesStatus !== 'pending' && !stopFetching) ||
      (currentLocale && prevLocale && currentLocale !== prevLocale)
    ) {
      dispatch(fetchGetTemplateStories({ templateId }));
    }
  }, [templateId, dispatch, currentLocale, prevLocale, stopFetching, templatesStatus]);
};

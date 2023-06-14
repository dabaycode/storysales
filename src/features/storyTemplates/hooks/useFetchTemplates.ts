import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { Templates } from '@features';
import { usePrevious } from '@hooks';
import { fetchTemplates } from '../templatesSlice';

export const useFetchTemplates = (category?: Templates.Category, stopFetching?: boolean) => {
  const dispatch = useAppDispatch();
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);
  const prevLocale = usePrevious(currentLocale);
  const templatesStatus = useSelector((state: RootState) => state.templates.status);
  const appStatus = useSelector((store: RootState) => store.appManager.status);

  useEffect(() => {
    if (
      category &&
      ((templatesStatus !== 'pending' && appStatus === 'loaded' && !stopFetching) ||
        (currentLocale && prevLocale && currentLocale !== prevLocale))
    ) {
      dispatch(fetchTemplates({ category }));
    }
  }, [dispatch, currentLocale, prevLocale, stopFetching, category]);
};

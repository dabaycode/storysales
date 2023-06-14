import { RootState, useAppDispatch } from '@store';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchTemplates } from '@features/storyTemplates';
import { Templates } from '@features';
import { fetchGroups } from '../groupsSlice';

interface UseFetchGroupsProps {
  appId?: string;
  isTemplates?: boolean;
  templateCategory?: Templates.Category;
}

export const useFetchGroups = ({ appId, isTemplates, templateCategory }: UseFetchGroupsProps) => {
  const dispatch = useAppDispatch();

  const appsStatus = useSelector((store: RootState) => store.appManager.status);

  useEffect(() => {
    if (appsStatus === 'loaded' && appId && !isTemplates) {
      dispatch(fetchGroups({ appId }));
    } else if (isTemplates && templateCategory) {
      dispatch(
        fetchTemplates({
          category: templateCategory
        })
      );
    }
  }, [appsStatus, appId, dispatch, isTemplates, templateCategory]);
};

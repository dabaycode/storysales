import { StoriesGroup } from '@features';
import { RootState } from '@store';
import { useSelector } from 'react-redux';

export const useGroup = (groupId: string): StoriesGroup | undefined => {
  const groupsList = useSelector((store: RootState) => store.groups);
  const storiesGroups = groupsList.groups.find((item: StoriesGroup) => item.id === groupId);

  return storiesGroups;
};

import { RootState } from '@store';
import { useSelector } from 'react-redux';
import { GroupsType, StoriesGroup } from '../types';

export const useGroup = (groupId: string, type: GroupsType): StoriesGroup | undefined => {
  const groupList = useSelector((store: RootState) => store.groups);
  const onboardingList = useSelector((store: RootState) => store.onboardings);

  const list = type !== GroupsType.ONBOARDING ? groupList.groups : onboardingList.onboardings;
  const storiesGroups = list.find((item: StoriesGroup) => item.id === groupId);

  return storiesGroups;
};

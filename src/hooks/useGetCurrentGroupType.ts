import { useMemo } from 'react';
import { GroupsType, GroupTypeAlias } from '@features/groups/types';

interface UseGetCurrentGroupTypeParams {
  groupType?: GroupTypeAlias;
  groupId?: string;
  parentGroupId?: string;
}

const getGroupType = (groupType: string) => {
  if (groupType === GroupTypeAlias.HIGHLIGHTS) {
    return GroupsType.PARENT_GROUP;
  }

  if (groupType === GroupTypeAlias.CAROUSEL) {
    return GroupsType.CAROUSEL;
  }

  if (groupType === GroupTypeAlias.POPVIDEO) {
    return GroupsType.PREVIEW_WIDGET;
  }

  return null;
};

export const useGetCurrentGroupType = ({
  groupType,
  groupId,
  parentGroupId
}: UseGetCurrentGroupTypeParams): GroupsType | null =>
  useMemo(() => {
    const currentPath = window.location.pathname;

    if (currentPath.includes('/highlights/')) {
      return GroupsType.PARENT_GROUP;
    }
    if (currentPath.includes('/carousel/')) {
      return GroupsType.CAROUSEL;
    }
    if (currentPath.includes('/popvideo/')) {
      return GroupsType.PREVIEW_WIDGET;
    }
    if (currentPath.includes('/onboarding/')) {
      return GroupsType.ONBOARDING;
    }

    if (!groupType && groupId && parentGroupId) {
      return GroupsType.PARENT_GROUP;
    }

    return getGroupType(groupType || '');
  }, [groupType, groupId, parentGroupId]);

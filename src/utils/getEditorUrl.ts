import { GroupsType } from '@features/groups';

interface GetEditorUrlParams {
  appId: string;
  type: GroupsType;
  groupId: string;
  parentGroupId?: string;
}

export const getEditorUrl = ({
  appId,
  type,
  groupId,
  parentGroupId
}: GetEditorUrlParams): string => {
  switch (type) {
    case GroupsType.PARENT_GROUP:
      return parentGroupId && groupId !== parentGroupId
        ? `/editor/${appId}/highlights/${parentGroupId}/${groupId}`
        : `/editor/${appId}/highlights/${groupId}`;
    case GroupsType.CAROUSEL:
      return `/editor/${appId}/carousel/${groupId}`;
    case GroupsType.PREVIEW_WIDGET:
      return `/editor/${appId}/popvideo/${groupId}`;
    case GroupsType.ONBOARDING:
      return `/editor/${appId}/onboarding/${groupId}`;
    default:
      // Fallback to legacy URL structure
      return `/editor/${appId}/${type}/${groupId}`;
  }
};

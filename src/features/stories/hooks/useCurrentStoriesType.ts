import { GroupsType } from '@features/groups';

export const useCurrentStoriesType = (type: GroupsType) =>
  type === GroupsType.TEMPLATE ? 'templateStories' : 'stories';

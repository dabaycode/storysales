import { GroupsType } from '@features/groups';
import { templateStoriesSlice } from '@features/storyTemplates';
import { storiesSlice } from '../storiesSlice';

export const useCurrentStoriesSlice = (type?: GroupsType) =>
  type === GroupsType.TEMPLATE ? templateStoriesSlice : storiesSlice;

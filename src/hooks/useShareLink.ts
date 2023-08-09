import { GroupsType } from '@features';
import { useGroup } from '@features/groups/hooks';
import { useGetStory } from '@features/stories/hooks';
import { useMemo } from 'react';

export const useShareLink = ({ groupId, storyId }: { groupId: string; storyId?: string }) => {
  const storiesGroup = useGroup(groupId, GroupsType.GROUP);
  const story = useGetStory(storyId);

  const link = useMemo(() => {
    if (story?.layerData.shortDataId) {
      return `${process.env.REACT_APP_SITE_URL}/share/${story?.layerData.shortDataId}`;
    }

    if (storiesGroup?.settings?.shortDataId) {
      return `${process.env.REACT_APP_SITE_URL}/share/${storiesGroup?.settings?.shortDataId}`;
    }

    return '';
  }, [story?.layerData.shortDataId, storiesGroup?.settings?.shortDataId]);

  return link;
};

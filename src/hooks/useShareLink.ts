import { useMemo } from 'react';

export const useShareLink = ({
  appToken,
  groupId,
  storyId
}: {
  appToken: string;
  groupId: string;
  storyId?: string;
}) => {
  const link = useMemo(() => {
    if (!storyId) return `${process.env.REACT_APP_SITE_URL}/sharing/${appToken}/${groupId}`;

    return `${process.env.REACT_APP_SITE_URL}/sharing/${appToken}/${groupId}/${storyId}`;
  }, [appToken, groupId, storyId]);

  return link;
};

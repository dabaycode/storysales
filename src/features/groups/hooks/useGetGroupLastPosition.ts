import { RootState } from '@store';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getLastGroupsPosition } from '@utils';
import { GroupsType } from '../types';

export const useGetGroupLastPosition = (type: GroupsType): number => {
  const groups = useSelector((state: RootState) => state.groups.groups);
  const groupsByType = groups.filter((group) => group.type === type);
  const [lastPosition, setLastPosition] = useState<number>(0);

  useEffect(() => {
    const currentLastPosition = getLastGroupsPosition(groupsByType);

    setLastPosition(currentLastPosition);
  }, [groupsByType]);

  return lastPosition;
};

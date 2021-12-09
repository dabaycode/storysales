import React from 'react';
import { storiesSlice, StoryStatus } from '@features';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { FilterControlGroup } from '@components';

type PropsType = {
  className?: string;
};

export const StoriesFilter: React.FC<PropsType> = ({ className }) => {
  const dispatch = useAppDispatch();
  const filter = useSelector((state: RootState) => state.stories.filter);

  const handleSetStatus = (status: StoryStatus) => {
    dispatch(storiesSlice.actions.setFilter(status));
  };

  return (
    <FilterControlGroup
      className={className}
      current={filter}
      items={[
        {
          id: StoryStatus.DRAFT,
          title: 'Draft'
        },
        {
          id: StoryStatus.ACTIVE,
          title: 'Active'
        },
        {
          id: StoryStatus.INACTIVE,
          title: 'Archive'
        }
      ]}
      onChange={handleSetStatus}
    />
  );
};

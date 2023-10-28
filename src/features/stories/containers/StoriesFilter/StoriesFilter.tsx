import React, { useEffect, useState } from 'react';
import { GroupsType, storiesSlice, StoryStatus } from '@features';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useTranslation } from 'react-i18next';
import { FilterControlGroup } from '@components';
import { getActiveStoriesFlattenedArr } from '@utils';

type StoriesFilterProps = {
  type: GroupsType;
  className?: string;
};

export const StoriesFilter: React.FC<StoriesFilterProps> = ({ className, type }) => {
  const dispatch = useAppDispatch();
  const stories = useSelector((state: RootState) => state.stories);
  const app = useSelector((state: RootState) => state.appManager);
  const filter = stories.filter;

  const { t } = useTranslation();

  const [isCalculating, setIsCalculating] = useState(true);

  const [counts, setCounts] = useState({
    draft: 0,
    active: 0,
    archive: 0
  });

  useEffect(() => {
    const currentCount = {
      draft: 0,
      active: 0,
      archive: 0
    };

    if (app.currentLocale && stories.status === 'loaded') {
      const storiesArray = getActiveStoriesFlattenedArr(stories.stories);

      storiesArray.forEach((story) => {
        if (app.currentLocale && story.storyData[app.currentLocale]) {
          const currentStatus = story.storyData[app.currentLocale].status;
          // @ts-ignore
          currentCount[currentStatus] += 1;
        }
      });
      setCounts(currentCount);
      setIsCalculating(false);
    }
  }, [app.currentLocale, stories.status, stories.stories]);

  useEffect(() => {
    if (!isCalculating && counts.active) {
      dispatch(storiesSlice.actions.setFilter(StoryStatus.ACTIVE));
    }
  }, [isCalculating]);

  const handleSetStatus = (status: StoryStatus) => {
    dispatch(storiesSlice.actions.setFilter(status));
  };

  const tabs = [
    {
      id: StoryStatus.DRAFT,
      title: t('dashboard.stories.draft'),
      count: counts.draft
    },
    {
      id: StoryStatus.ACTIVE,
      title: t('dashboard.stories.published'),
      count: counts.active
    }
  ].filter((item) => {
    if (type === GroupsType.ONBOARDING) {
      return item.id !== StoryStatus.INACTIVE;
    }

    return true;
  });

  return (
    <FilterControlGroup
      className={className}
      current={filter}
      items={tabs}
      onChange={handleSetStatus}
    />
  );
};

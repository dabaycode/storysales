import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { storiesSlice, StoryStatus } from '@features';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useTranslation } from 'react-i18next';
import { FilterControlGroup } from '@components';

type PropsType = {
  className?: string;
};

export const StoriesFilter: React.FC<PropsType> = ({ className }) => {
  const dispatch = useAppDispatch();
  const stories = useSelector((state: RootState) => state.stories);
  const app = useSelector((state: RootState) => state.appManager);
  const filter = stories.filter;

  const { t } = useTranslation();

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
      // eslint-disable-next-line guard-for-in
      for (const key in stories.stories) {
        if (stories.stories[key].storyData[app.currentLocale]) {
          const currentStatus = stories.stories[key].storyData[app.currentLocale].status;
          // @ts-ignore
          currentCount[currentStatus] += 1;
        }
      }
      setCounts(currentCount);
    }
  }, [app.currentLocale, stories.stories]);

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
          title: t('dashboard.stories.draft'),
          count: counts.draft
        },
        {
          id: StoryStatus.ACTIVE,
          title: t('dashboard.stories.published'),
          count: counts.active
        },
        {
          id: StoryStatus.INACTIVE,
          title: t('dashboard.stories.expired'),
          count: counts.archive
        }
      ]}
      onChange={handleSetStatus}
    />
  );
};

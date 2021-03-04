import React from 'react';
import cn from 'classnames';
import { useRouteMatch } from 'react-router-dom';
import { GroupNavigation } from '@components/group/index';
import { Stories, StoriesCard } from '@components/stories/index';
import './AppByIdPage.scss';

const CLASS_NAME = 'AppByIdPage';

export const AppByIdPage = () => {
  const groupNavigationItems = [{ name: 'Group1', image: 'https://via.placeholder.com/64x64' }];

  const { path } = useRouteMatch();

  const StoriesCardAdd = () => <StoriesCard variant="add" />;

  const storiesItems = [
    { id: '1', component: StoriesCard },
    { id: '2', component: StoriesCard },
    { id: '3', component: StoriesCardAdd }
  ];

  return (
    <div className={cn(CLASS_NAME)}>
      <GroupNavigation items={groupNavigationItems} />
      <div className={cn(`${CLASS_NAME}__groups`)}>
        <Stories items={storiesItems} />
      </div>
    </div>
  );
};

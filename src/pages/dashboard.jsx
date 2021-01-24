import React from 'react';
import { Layout } from 'components/layout';
import { Header, HeaderButton } from 'components/header';
import { GroupNavigation } from 'components/group/index';
import { Stories, StoriesCard } from 'components/stories/index';

const DashboardPage = () => {
  const groupNavigationItems = [{ name: 'Group1', image: 'https://via.placeholder.com/64x64' }];

  const StoriesCardAdd = () => <StoriesCard variant="add" />;

  const storiesItems = [
    { id: '1', component: StoriesCard },
    { id: '2', component: StoriesCard },
    { id: '3', component: StoriesCardAdd }
  ];

  const HeaderComponent = () => (
    <>
      <Header>
        <HeaderButton iconName="plus" text="Add new app" />
      </Header>
      <GroupNavigation items={groupNavigationItems} />
    </>
  );

  return (
    <Layout contentClassName="py-0" header={HeaderComponent} isHeader>
      <Stories items={storiesItems} />
    </Layout>
  );
};

export default DashboardPage;

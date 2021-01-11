import React from 'react';
import Layout from 'components/layout/layout'
import { Header, HeaderBtn } from 'components/header/index'
import { GroupNavigation } from 'components/group/index'
import { Stories, StoriesCard } from 'components/stories/index'


const DashboardPage = () => {
  const groupNavigationItems = [
    { name: "Group1", image: 'https://via.placeholder.com/64x64' },
  ];

  const StoriesCardAdd = () => (
    <StoriesCard variant="add" />
  )

  const storiesItems = [
    { id: "1", component: StoriesCard },
    { id: "2", component: StoriesCard },
    { id: "3", component: StoriesCardAdd },
  ];

  const HeaderComponent = () => (
    <>
      <Header>
        <HeaderBtn iconName="plus" text="Add new app" />
      </Header>
      <GroupNavigation items={groupNavigationItems} />
    </>
  )

  return (
    <Layout isHeader header={HeaderComponent} contentClassName="py-0">
      <Stories items={storiesItems} />
    </Layout>
  )
};

export default DashboardPage;

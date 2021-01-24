import React from 'react';
import { Layout } from 'components/layout';
import { Stories, StoriesCard } from 'components/stories/index';
import { Header, HeaderButton } from 'components/header';

const EditorPage = () => {
  const HeaderComponent = () => (
    <>
      <Header>
        <div className="header-actions">
          <HeaderButton href="/dashboard" iconName="chevron-left" tag="a" text="Back" />
          <HeaderButton iconName="ru" iconVariant="flag" text="Russian" />
        </div>
        <div className="header-actions">
          <HeaderButton avatar="http://placehold.it/24x24" text="Group 1" />
        </div>
        <div className="header-actions">
          <HeaderButton text="Cancel" />
          <HeaderButton color="primary" iconName="save" text="Save" />
        </div>
      </Header>
    </>
  );

  const StoriesCardText = () => <StoriesCard editor="editor" variant="text" />;

  const storiesItems = [
    { id: '1', component: StoriesCard },
    { id: '3', component: StoriesCardText }
  ];

  return (
    <Layout contentClassName="py-0" header={HeaderComponent} isHeader isSidemenu isSubmenu>
      <Stories editor items={storiesItems} view="tale" />
    </Layout>
  );
};

export default EditorPage;

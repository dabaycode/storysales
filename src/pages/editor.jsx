import React from 'react';
import Layout from 'components/layout/layout'
import {Stories, StoriesCard} from 'components/stories/index';
import { Header, HeaderBtn } from 'components/header/index';

const EditorPage = () => {
  const HeaderComponent = () => (
    <>
      <Header>
        <div className="header-actions">
          <HeaderBtn iconName="chevron-left" text="Back" tag="a" href="/dashboard" />
          <HeaderBtn iconName="ru" text="Russian" iconVariant="flag" />
        </div>
        <div className="header-actions">
          <HeaderBtn text="Group 1" avatar="http://placehold.it/24x24" />
        </div>
        <div className="header-actions">
          <HeaderBtn text="Cancel" />
          <HeaderBtn iconName="save" text="Save" color="primary" />
        </div>
      </Header>
    </>
  )

  const StoriesCardText = () => (
    <StoriesCard variant="text" editor="editor" />
  )

  const storiesItems = [
    { id: "1", component: StoriesCard },
    { id: "3", component: StoriesCardText },
  ];

  return (
    <Layout isHeader isSidemenu isSubmenu contentClassName="py-0" header={HeaderComponent}>
      <Stories editor view="tale" items={storiesItems} />
    </Layout>
  )
};

export default EditorPage;

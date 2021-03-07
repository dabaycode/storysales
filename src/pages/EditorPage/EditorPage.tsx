import React from 'react';
import { Stories, StoriesCard, Header, HeaderButton } from '@components';
import { AppLayout } from '@layouts';

import 'emoji-mart/css/emoji-mart.css';

const StoriesCardText = () => <StoriesCard editor="editor" variant="text" />;

const HeaderComponent = () => (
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
);

const storiesItems = [
  { id: '1', component: StoriesCard },
  { id: '3', component: StoriesCardText }
];

export const EditorPage = () => (
  <AppLayout contentClassName="py-0" header={HeaderComponent} isHeader isSidemenu isSubmenu>
    <Stories editor items={storiesItems} view="tale" />
  </AppLayout>
);

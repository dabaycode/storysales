import React from 'react';
import { Layout, Header, HeaderButton, TabContainer } from '@components';

import { settingsPageTabs } from './_constants';

export const SettingsPage = () => {
  const HeaderComponent = () => (
    <Header>
      <HeaderButton href="/dashboard" iconName="chevron-left" tag="a" text="Back to stories" />
    </Header>
  );

  return (
    <Layout contentClassName="py-0" header={HeaderComponent} isHeader>
      <TabContainer tabs={settingsPageTabs} variant="wide" />
    </Layout>
  );
};

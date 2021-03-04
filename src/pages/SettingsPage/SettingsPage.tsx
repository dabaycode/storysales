import React from 'react';
import { Layout } from '@components/layout';
import { TabContainer } from '@components/tab/index';
import { Header, HeaderButton } from '@components/Header';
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

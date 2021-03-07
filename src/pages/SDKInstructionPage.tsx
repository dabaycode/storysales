import React from 'react';
import { Layout, SDKInstructionModal, Header, HeaderButton, UserHeaderDropdown } from '@components';

const HeaderComponent = () => (
  <Header>
    <HeaderButton iconName="plus" text="Add group" />
    <div className="ml-auto">
      <UserHeaderDropdown />
    </div>
  </Header>
);

export const SDKInstructionPage = () => (
  <Layout header={HeaderComponent} isHeader>
    <SDKInstructionModal />
  </Layout>
);

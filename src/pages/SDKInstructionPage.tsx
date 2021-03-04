import React from 'react';
import { Layout } from '@components/layout';
import { Header, HeaderButton } from '@components/Header';
import { UserHeaderDropdown } from '@components/dropdowns';
import { SDKInstructionModal } from '@components/modals/index';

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

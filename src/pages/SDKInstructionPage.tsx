import React from 'react';
import { SDKInstructionModal, Header, HeaderButton, UserHeaderDropdown } from '@components';
import { AppLayout } from '@layouts';

const HeaderComponent = () => (
  <Header>
    <HeaderButton iconName="plus" text="Add group" />
    <div className="ml-auto">
      <UserHeaderDropdown />
    </div>
  </Header>
);

export const SDKInstructionPage = () => (
  <AppLayout header={HeaderComponent} isHeader>
    <SDKInstructionModal />
  </AppLayout>
);

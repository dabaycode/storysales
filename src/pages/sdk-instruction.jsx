import React from 'react';
import { Layout } from 'components/layout';
import { Header, HeaderButton } from 'components/header';
import { UserHeaderDropdown } from 'components/dropdowns/index';
import { SDKInstructionModal } from 'components/modals/index';

const SDKInstructionPage = () => {
  const HeaderComponent = () => (
    <>
      <Header>
        <HeaderButton iconName="plus" text="Add group" />
        <div className="ml-auto">
          <UserHeaderDropdown />
        </div>
      </Header>
    </>
  );

  return (
    <Layout header={HeaderComponent} isHeader>
      <SDKInstructionModal />
    </Layout>
  );
};

export default SDKInstructionPage;

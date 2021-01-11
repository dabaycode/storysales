import React from 'react';
import Layout from 'components/layout/layout'
import { Header, HeaderBtn } from 'components/header/index'
import { UserHeaderDropdown } from 'components/dropdowns/index';
import { SDKInstructionModal } from 'components/modals/index';


const SDKInstructionPage = () => {
  const HeaderComponent = () => (
    <>
      <Header>
        <HeaderBtn iconName="plus" text="Add group" />
        <div className="ml-auto">
          <UserHeaderDropdown />
        </div>
      </Header>
    </>
  )

  return (
    <Layout isHeader header={HeaderComponent}>
      <SDKInstructionModal />
    </Layout>
  )
};

export default SDKInstructionPage;

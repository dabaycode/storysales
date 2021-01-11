import React from 'react';
import Layout from 'components/layout/layout'
import { Header, HeaderBtn } from 'components/header/index'
import { GroupNavigation } from 'components/group/index'
import { UserHeaderDropdown } from 'components/dropdowns/index';


const AddGroupPage = () => {
  const HeaderComponent = () => (
    <>
      <Header>
        <HeaderBtn iconName="plus" text="Add group" />
        <div className="ml-auto">
          <UserHeaderDropdown />
        </div>
      </Header>
      <GroupNavigation />
    </>
  )

  return (
    <Layout isHeader header={HeaderComponent} />
  )
};

export default AddGroupPage;

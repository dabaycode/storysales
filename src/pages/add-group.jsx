import React from 'react';
import { Layout } from 'components/layout';
import { Header, HeaderButton } from 'components/header';
import { GroupNavigation } from 'components/group/index';
import { UserHeaderDropdown } from 'components/dropdowns/index';

const AddGroupPage = () => {
  const HeaderComponent = () => (
    <>
      <Header>
        <HeaderButton iconName="plus" text="Add group" />
        <div className="ml-auto">
          <UserHeaderDropdown />
        </div>
      </Header>
      <GroupNavigation />
    </>
  );

  return <Layout header={HeaderComponent} isHeader />;
};

export default AddGroupPage;

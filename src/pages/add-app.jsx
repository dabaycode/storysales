import React, { useState } from 'react';
import { Layout } from 'components/layout';
import { AddAppModal } from 'components/modals/index';
import { Header, HeaderButton } from 'components/header';
import { UserHeaderDropdown } from 'components/dropdowns/index';

const AddAppPage = () => {
  const [addAppModal, setAddAppModal] = useState(false);
  const toggleAddAppModal = () => setAddAppModal(!addAppModal);

  const HeaderComponent = () => (
    <Header>
      <HeaderButton iconName="plus" onClick={toggleAddAppModal} text="Add new app" />
      <div className="ml-auto">
        <UserHeaderDropdown />
      </div>
    </Header>
  );

  return (
    <Layout header={HeaderComponent} isHeader>
      <AddAppModal isOpen={addAppModal} toggle={toggleAddAppModal} />
    </Layout>
  );
};

export default AddAppPage;

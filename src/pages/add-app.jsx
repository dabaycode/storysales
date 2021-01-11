import React, { useState } from 'react';
import Layout from 'components/layout/layout'
import { AddAppModal } from 'components/modals/index'
import { Header, HeaderBtn } from 'components/header/index'
import { UserHeaderDropdown } from 'components/dropdowns/index'


const AddAppPage = () => {
  const [addAppModal, setAddAppModal] = useState(false);
  const toggleAddAppModal = () => setAddAppModal(!addAppModal);

  const HeaderComponent = () => (
    <Header>
      <HeaderBtn iconName="plus" text="Add new app" onClick={toggleAddAppModal} />
      <div className="ml-auto">
        <UserHeaderDropdown />
      </div>
    </Header>
  )

  return (
    <Layout isHeader header={HeaderComponent}>
      <AddAppModal isOpen={addAppModal} toggle={toggleAddAppModal} />
    </Layout>
  )
};

export default AddAppPage;

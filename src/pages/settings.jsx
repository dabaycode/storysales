import React, { useState } from 'react';
import { Form, Row, Col } from 'reactstrap';
import { Layout } from 'components/layout';
import Input from 'components/input/input';
import { Button } from 'components/button';
import { TabContainer } from 'components/tab/index';
import { FormGroup, FormLabel as Label, FormText } from 'components/form/index';
import { AppsTable, TeamsTable, InvationsTable, DevicesTable } from 'components/tables/index';
import { AddAppModal, InviteUserModal } from 'components/modals/index';
import { Header, HeaderButton } from 'components/header';

const SettingsPage = () => {
  const sectionClasses = 'd-flex flex-column';
  const headerClasses = 'd-flex flex-nowrap align-items-center mb-1_25';
  const titleClasses = 'h4 text-truncate flex-fill';
  const dividerClasses = 'mt-1_875 section-divider';

  const AppSettingsComponent = () => {
    const [addAppModal, setAddAppModal] = useState(false);
    const toggleAddAppModal = () => setAddAppModal(!addAppModal);

    return (
      <>
        <section className={sectionClasses}>
          <header className={headerClasses}>
            <h4 className={titleClasses}>App Settings</h4>
            <Button
              color="primary"
              iconName="plus"
              onClick={toggleAddAppModal}
              onKeyDown={toggleAddAppModal}
              size="xs"
              text="Add new app"
            />
          </header>
          <AppsTable />
        </section>
        <AddAppModal isOpen={addAppModal} toggle={toggleAddAppModal} />
      </>
    );
  };

  const TeamComponent = () => {
    const [inviteUserModal, setInviteUserModal] = useState(false);
    const toggleInviteUserModal = () => setInviteUserModal(!inviteUserModal);

    return (
      <>
        <section className={sectionClasses}>
          <header className={headerClasses}>
            <h4 className={titleClasses}>Team</h4>
            <Button
              color="primary"
              iconName="plus"
              onClick={toggleInviteUserModal}
              onKeyDown={toggleInviteUserModal}
              size="xs"
              text="Invite User"
            />
          </header>
          <TeamsTable />
        </section>
        <div className={dividerClasses} />
        <section className={sectionClasses}>
          <header className={headerClasses}>
            <h4 className={titleClasses}>Invation</h4>
          </header>
          <InvationsTable />
        </section>
        <InviteUserModal isOpen={inviteUserModal} toggle={toggleInviteUserModal} />
      </>
    );
  };

  const AccountsComponent = () => (
    <Row noGutters>
      <Col xs={4}>
        <section className="form-section d-flex flex-column">
          <Form>
            <h4 className="h4 mb-1_875">Accounts settings</h4>
            <FormGroup>
              <Label color="black">Your Name</Label>
              <Input color="white" type="text" value="Viktor Seraleev" />
            </FormGroup>
            <FormGroup>
              <Label color="black">Email</Label>
              <Input color="white" type="text" value="seraleev@yandex.ru" />
            </FormGroup>
            <div className="mt-1_875" />
            <h4 className="h4 mb-1_875">Change Password</h4>
            <FormGroup>
              <Label color="black">New Password</Label>
              <Input color="white" placeholder="Password" type="password" />
              <FormText color="black">Password must contain at least 8 characters</FormText>
            </FormGroup>
            <FormGroup>
              <Label color="black">Repeat password</Label>
              <Input color="white" placeholder="New password" type="password" />
            </FormGroup>
            <div className="mt-1_25">
              <Button block color="primary" text="Save Information" />
            </div>
          </Form>
        </section>
      </Col>
    </Row>
  );

  const BillingComponent = () => <div>4</div>;

  const TestDeviceComponent = () => (
    <section className={sectionClasses}>
      <header className={headerClasses}>
        <h4 className={titleClasses}>Test device</h4>
        <Button color="primary" iconName="plus" size="xs" text="Add new device" />
      </header>
      <DevicesTable />
    </section>
  );

  const tabs = [
    { text: 'App Settings', id: '1', component: AppSettingsComponent },
    { text: 'Team', id: '2', component: TeamComponent },
    { text: 'Accounts', id: '3', component: AccountsComponent },
    { text: 'Billing', id: '4', component: BillingComponent },
    { text: 'Test device', id: '5', component: TestDeviceComponent }
  ];

  const HeaderComponent = () => (
    <>
      <Header>
        <HeaderButton href="/dashboard" iconName="chevron-left" tag="a" text="Back to stories" />
      </Header>
    </>
  );

  return (
    <Layout contentClassName="py-0" header={HeaderComponent} isHeader>
      <TabContainer tabs={tabs} variant="wide" />
    </Layout>
  );
};

export default SettingsPage;

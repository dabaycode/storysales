import React, { useState } from 'react';
import { Button } from '@components/button';
import { TeamsTable, InvationsTable } from '@components/tables/index';
import { InviteUserModal } from '@components/modals/index';

const sectionClasses = 'd-flex flex-column';
const headerClasses = 'd-flex flex-nowrap align-items-center mb-1_25';
const titleClasses = 'h4 text-truncate flex-fill';
const dividerClasses = 'mt-1_875 section-divider';

const CLASS_NAME = 'TeamTab';

export const TeamTab = () => {
  const [inviteUserModal, setInviteUserModal] = useState(false);
  const toggleInviteUserModal = () => setInviteUserModal(!inviteUserModal);

  return (
    <div className={CLASS_NAME}>
      <section className={sectionClasses}>
        <header className={headerClasses}>
          <h4 className={titleClasses}>Team</h4>
          <Button
            color="primary"
            iconName="plus"
            size="xs"
            text="Invite User"
            onClick={toggleInviteUserModal}
            onKeyDown={toggleInviteUserModal}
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
    </div>
  );
};

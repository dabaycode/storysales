import React, { useCallback, useState } from 'react';
import { Button } from '@components/button';
import { AppsTable } from '@components/tables';
import { AddAppModal } from '@components/modals';

const sectionClasses = 'd-flex flex-column';
const headerClasses = 'd-flex flex-nowrap align-items-center mb-1_25';
const titleClasses = 'h4 text-truncate flex-fill';

const CLASS_NAME = 'AppSettingsTab';

export const AppSettingsTab = () => {
  const [addAppModal, setAddAppModal] = useState(false);
  const toggleAddAppModal = useCallback(() => setAddAppModal(!addAppModal), [addAppModal]);

  return (
    <div className={CLASS_NAME}>
      <section className={sectionClasses}>
        <header className={headerClasses}>
          <h4 className={titleClasses}>App Settings</h4>
          <Button
            color="primary"
            iconName="plus"
            size="xs"
            text="Add new app"
            onClick={toggleAddAppModal}
            onKeyDown={toggleAddAppModal}
          />
        </header>
        <AppsTable />
      </section>
      <AddAppModal isOpen={addAppModal} toggle={toggleAddAppModal} />
    </div>
  );
};

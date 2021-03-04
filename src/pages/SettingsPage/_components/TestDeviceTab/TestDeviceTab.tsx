import React from 'react';
import { Button } from '@components/button';
import { DevicesTable } from '@components/tables/index';

const sectionClasses = 'd-flex flex-column';
const headerClasses = 'd-flex flex-nowrap align-items-center mb-1_25';
const titleClasses = 'h4 text-truncate flex-fill';

export const TestDeviceTab = () => (
  <section className={sectionClasses}>
    <header className={headerClasses}>
      <h4 className={titleClasses}>Test device</h4>
      <Button color="primary" iconName="plus" size="xs" text="Add new device" />
    </header>
    <DevicesTable />
  </section>
);

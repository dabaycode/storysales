import React from 'react';
import { Button, SwitchButton  } from 'components/button/index'
import { CopyInput } from 'components/input/index'
import Icon from 'components/icon/icon'
import { Table, TableHead, TableRow, TableCellBody, TableCellHead } from 'components/table/index'
import { AppActionsDropdown } from 'components/dropdowns/index'
import  './apps-table.scss'

const AppsTable = () => {
  const appRows = [1, 2, 3].map((number) => (
    <TableRow>
      <TableCellBody className="pl-1" name="app">
        <span className="d-flex align-items-center text-truncate">
          <Icon className="mr-0_5 w-1_5 h-1_5" name="story-sdk" />
          <span className="text-sm">Ingrid Planner for instagram</span>
        </span>
      </TableCellBody>
      <TableCellBody name="token">
        <CopyInput type="text" value="app_QZHZ6GhAdrcr6G56hjk8u6uKx2Csug" color="blue" size="sm" iconClassName="text-primary" onlyIcon iconPosition="left" />
      </TableCellBody>
      <TableCellBody name="share">
        <SwitchButton className="w-4_25" id="exampleCustomSwitch2" name="customSwitch" label="Off" color="blue" />
      </TableCellBody>
      <TableCellBody name="url">
        <Button className="w-6_25" color="blue"><span className="dotted">O items</span></Button>
      </TableCellBody>
      <TableCellBody className="pr-1_875 text-center" name="actions">
        <AppActionsDropdown />
      </TableCellBody>
    </TableRow>
  ));

  return (
    <Table className="apps-table">
      <TableHead>
        <TableCellHead className="pl-1" name="app">Apps</TableCellHead>
        <TableCellHead name="token">Token</TableCellHead>
        <TableCellHead name="share">Share Stories</TableCellHead>
        <TableCellHead name="url">Url and Instance</TableCellHead>
        <TableCellHead name="actions" className="pr-1_875 text-center">Actions</TableCellHead>
      </TableHead>
      {appRows}
    </Table>
  )
};

export default AppsTable;

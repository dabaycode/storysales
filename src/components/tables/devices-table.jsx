import React from 'react';
import { Table, TableHead, TableRow, TableCellBody, TableCellHead } from 'components/table/index'
import { DeviceActionsDropdown } from 'components/dropdowns/index'
import Icon from 'components/icon/icon'
import  './devices-table.scss'

const DevicesTable = () => {
  const deviceRows = [1, 2, 3].map((number) => (
    <TableRow>
      <TableCellBody name="id" className="pl-1">
        <span className="d-flex align-items-center text-truncate">
          <Icon className="mr-0_5 w-1_5 h-1_5" name="story-sdk" />
          <span className="text-sm">Ingrid Planner for instagram</span>
        </span>
      </TableCellBody>
      <TableCellBody name="name">
        <span className="text-sm">name of device</span>
      </TableCellBody>
      <TableCellBody name="platform">
        <span className="text-sm">platform</span>
      </TableCellBody>
      <TableCellBody name="actions" className="pr-1_875 text-center">
        <DeviceActionsDropdown />
      </TableCellBody>
    </TableRow>
  ));

  return (
    <Table className="devices-table">
      <TableHead>
        <TableCellHead className="pl-1" name="id">Device ID (IDFA or Advertising ID)</TableCellHead>
        <TableCellHead name="name">Name of Device</TableCellHead>
        <TableCellHead name="platform">Platform</TableCellHead>
        <TableCellHead name="actions" className="pr-1_875 text-center">Actions</TableCellHead>
      </TableHead>
      {deviceRows}
    </Table>
  )
};

export default DevicesTable;

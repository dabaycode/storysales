import React from 'react';
import { Table, TableHead, TableRow, TableCellBody, TableCellHead } from 'components/table/index';
import { InvationActionsDropdown } from 'components/dropdowns/index';
import './invations-table.scss';

export const InvationsTable = () => {
  const avatarClass = 'w-1_5 h-1_5 object-cover rounded-circle mr-0_5';

  const invationRows = [1, 2, 3].map((number) => (
    <TableRow>
      <TableCellBody className="pl-1" name="user">
        <span className="d-flex align-items-center text-truncate">
          <img alt="" className={avatarClass} src="http://placehold.it/24x24/" />
          <span className="text-sm">Ingrid Planner for instagram</span>
        </span>
      </TableCellBody>
      <TableCellBody name="role">
        <div className="d-inline-flex h-2_5 rounded bg-blue position-relative px-0_75 align-items-center text-sm">
          Owner (you)
        </div>
      </TableCellBody>
      <TableCellBody className="pr-1_875 text-center" name="actions">
        <InvationActionsDropdown />
      </TableCellBody>
    </TableRow>
  ));

  return (
    <Table className="invations-table">
      <TableHead>
        <TableCellHead className="pl-1" name="user">
          Users
        </TableCellHead>
        <TableCellHead name="role">Role</TableCellHead>
        <TableCellHead className="pr-1_875 text-center" name="actions">
          Actions
        </TableCellHead>
      </TableHead>
      {invationRows}
    </Table>
  );
};

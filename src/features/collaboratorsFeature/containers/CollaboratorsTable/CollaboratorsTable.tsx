import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { fetchCollaborators } from '@features';
import {
  Table,
  TableHead,
  TableRow,
  TableBodyCell,
  TableHeadCell,
  TeamActionsDropdown
} from '@components';
import { RootState, useAppDispatch } from '../../../../store';

export const CollaboratorsTable: React.FunctionComponent = () => {
  const { appId } = useParams<{ appId: string }>();
  const dispatch = useAppDispatch();
  const collaborators = useSelector((store: RootState) => store.collaborators);

  React.useEffect(() => {
    if (collaborators.status === 'idle') {
      dispatch(fetchCollaborators({ appId }));
    }
  }, [collaborators.list, collaborators.status, appId, dispatch]);

  const avatarClass = 'w-1_5 h-1_5 object-cover rounded-circle mr-0_5';

  const teamRows = collaborators.list.map((collaborator) => (
    <TableRow key={collaborator.id}>
      <TableBodyCell>
        <span className="d-flex align-items-center text-truncate">
          <img alt="" className={avatarClass} src="http://placehold.it/24x24/" />
          <span className="text-sm">{collaborator.collabaratorEmail}</span>
        </span>
      </TableBodyCell>
      <TableBodyCell>
        <div className="d-inline-flex h-2_5 rounded bg-blue position-relative px-0_75 align-items-center text-sm">
          {collaborator.role}
        </div>
      </TableBodyCell>
      <TableBodyCell>
        <TeamActionsDropdown />
      </TableBodyCell>
    </TableRow>
  ));

  return (
    <Table>
      <TableHead>
        <TableHeadCell>Users</TableHeadCell>
        <TableHeadCell>Role</TableHeadCell>
        <TableHeadCell>Actions</TableHeadCell>
      </TableHead>
      {teamRows}
    </Table>
  );
};

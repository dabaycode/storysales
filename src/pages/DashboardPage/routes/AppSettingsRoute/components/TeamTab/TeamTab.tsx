import React from 'react';
import { CollaboratorsTable, InviteCollaboratorModal } from '@features';
import { SettingsTabLayout } from '@layouts';
import {
  Table,
  TableHead,
  TableRow,
  TableBodyCell,
  TableHeadCell,
  TeamActionsDropdown,
  IconPlus
} from '@components';
import { Button } from '@custom';

export const TeamTab: React.FunctionComponent = () => {
  const [modalIsOpen, setModalIsOpen] = React.useState(false);

  const handleOpenModal = () => setModalIsOpen(true);

  const handleCloseModal = () => setModalIsOpen(false);

  return (
    <SettingsTabLayout
      controlsGroup={
        <Button color="pink" leftIcon={IconPlus} text="Invite User" onClick={handleOpenModal} />
      }
      title="Collabolators"
      wide
    >
      <CollaboratorsTable />
      <InviteCollaboratorModal isOpen={modalIsOpen} onClose={handleCloseModal} />
    </SettingsTabLayout>
  );
};

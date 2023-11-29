import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { RootState, useAppDispatch } from '@store';
import {
  Collabarator,
  CollabaratorRole,
  fetchCollaborators,
  fetchRemoveCollaborator,
  useGetActionByAccess
} from '@features';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppFeatures } from '@features/user/consts';
import { FreshButton, FreshTable, FreshTableDataRow } from '@components/_fresh';
import { IconDeleteFresh, IconEditFresh } from '@components';
import { InviteTeamMemberModal } from './_components';
import { RemoveTeamMemberModal } from './_components/RemoveTeamMemberModal';
import './TeamTab.scss';

const b = block('TeamTab');
const s = block('GroupSettingsTab');

export const TeamTab: React.FC = () => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const { appId } = useParams<{ appId: string }>();

  const status = useSelector((store: RootState) => store.collaborators.status);
  const rows = useSelector((store: RootState) => store.collaborators.list);
  const currentUser = useSelector((store: RootState) => store.user.user);

  const [currentCollaborator, setCurrentCollaborator] = useState<Collabarator>();

  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [deleteCollaborator, setDeleteCollaborator] = useState<Collabarator>();

  useEffect(() => {
    dispatch(
      fetchCollaborators({
        appId
      })
    );
  }, [appId]);

  const teamTableHeaderCols = [
    {
      title: t('dashboard.team.user'),
      key: 'user'
    },
    {
      title: t('dashboard.team.role'),
      key: 'role'
    },
    {
      title: t('dashboard.team.action'),
      key: 'action'
    }
  ];

  const collaboratorsRoleMap = {
    [CollabaratorRole.OWNER]: t('dashboard.team.owner'),
    [CollabaratorRole.ADMIN]: t('dashboard.team.admin'),
    [CollabaratorRole.MEMBER]: t('dashboard.team.member')
  };

  const handleOpenDeleteCollaboratorModal = (collaborator: Collabarator) => {
    setDeleteCollaborator(collaborator);
  };

  const handleDeleteCollaborator = () => {
    if (deleteCollaborator) {
      dispatch(
        fetchRemoveCollaborator({
          appId,
          collaboratorId: deleteCollaborator.id
        })
      );

      setDeleteCollaborator(undefined);
    }
  };

  const handleEditCollaborator = (collaborator: Collabarator) => {
    setCurrentCollaborator(collaborator);
  };

  const getCollaboratorRow = (collaborator: Collabarator): FreshTableDataRow => ({
    user: collaborator.email,
    role: collaboratorsRoleMap[collaborator.role],
    action: (
      <div className={b('actions')}>
        <button
          className={b('actionButton')}
          disabled={collaborator.role === CollabaratorRole.OWNER}
          onClick={() => handleEditCollaborator(collaborator)}
        >
          <IconEditFresh className={b('actionIcon', { stroke: true })} />
        </button>
        <button
          className={b('actionButton')}
          disabled={collaborator.role === CollabaratorRole.OWNER}
          onClick={() => handleOpenDeleteCollaboratorModal(collaborator)}
        >
          <IconDeleteFresh className={b('actionIcon')} />
        </button>
      </div>
    )
  });

  const ownerData = {
    id: currentUser?.id ?? '',
    email: currentUser?.email ?? '',
    role: CollabaratorRole.OWNER,
    appId,
    creatorId: '',
    status: '',
    createdAt: '',
    updatedAt: ''
  };

  const collaboratorRows = [ownerData, ...rows].map((collaborator) =>
    getCollaboratorRow(collaborator)
  );

  const onInviteClick = useGetActionByAccess();

  return (
    <>
      <div>
        <div className={s('formHeader')}>
          <div className={s('formHeaderContent')}>
            <h1 className={s('formHeaderTitle')}>{t('dashboard.team.title')}</h1>
          </div>

          <FreshButton
            size="md"
            text={t('dashboard.team.inviteUser')}
            onClick={() => {
              onInviteClick(AppFeatures.COLLABORATORS, () => {
                setIsInviteModalOpen(true);
              });
            }}
          />
        </div>

        <FreshTable
          dataRows={collaboratorRows ?? []}
          emptyText={t('dashboard.team.noData')}
          headerCols={teamTableHeaderCols}
          isLoading={status === 'pending'}
        />
      </div>

      <InviteTeamMemberModal
        data={
          currentCollaborator
            ? {
              id: currentCollaborator.id,
              email: currentCollaborator.email,
              role: currentCollaborator.role
            }
            : undefined
        }
        isOpen={isInviteModalOpen || !!currentCollaborator}
        onClose={() => {
          setIsInviteModalOpen(false);

          if (currentCollaborator) {
            setCurrentCollaborator(undefined);
          }
        }}
      />

      <RemoveTeamMemberModal
        handleRemoveTeamMember={handleDeleteCollaborator}
        isOpen={!!deleteCollaborator}
        title={deleteCollaborator?.email ?? ''}
        onClose={() => {
          setDeleteCollaborator(undefined);
        }}
      />
    </>
  );
};

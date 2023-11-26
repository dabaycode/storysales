import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { RootState, useAppDispatch } from '@store';
import { Collabarator, CollabaratorRole, fetchCollaborators } from '@features';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FreshButton, FreshTable, FreshTableDataRow } from '@components/_fresh';
import './TeamTab.scss';
import { InviteTeamMemberModal } from './_components';

const b = block('TeamTab');
const s = block('GroupSettingsTab');

export const TeamTab: React.FC = () => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const { appId } = useParams<{ appId: string }>();

  const status = useSelector((store: RootState) => store.collaborators.status);
  const rows = useSelector((store: RootState) => store.collaborators.list);

  console.log(rows);

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(
      fetchCollaborators({
        appId
      })
    );
  }, [appId, dispatch]);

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
    [CollabaratorRole.ADMIN]: t('dashboard.team.admin'),
    [CollabaratorRole.MEMBER]: t('dashboard.team.member')
  };

  const getCollaboratorRow = (collaborator: Collabarator): FreshTableDataRow => ({
    user: collaborator.email,
    role: collaboratorsRoleMap[collaborator.role],
    action: 'action'
  });

  const collaboratorRows = rows.map((collaborator) => getCollaboratorRow(collaborator));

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
              setIsModalOpen(true);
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
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
        }}
      />
    </>
  );
};

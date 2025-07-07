import React, { useState, useMemo } from 'react';
import block from 'bem-cn';
import { useParams, useHistory } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  AppCollaborationFeatures,
  CropProps,
  GroupListItem,
  GroupsType,
  StoriesGroup,
  useGetActionByAccess,
  useGetActionByCollaboratorRole,
  groupsSlice
} from '@features';
import { AppFeatures } from '@features/user/consts';
import { UserRole } from '@features/user/types';
import { Icon } from '@components';
import { CreateGroupModal } from '../CreateGroupModal/CreateGroupModal';
import { RootState, useAppDispatch } from '../../../../store';
import { CreateOnboardingModal } from '../CreateOnboardingModal';
import { GroupsLineLoadItem } from './_components/GroupsLineLoadItem';
import './GroupsLine.scss';

const b = block('GroupsLine');

interface GroupsLineProps {
  groups: StoriesGroup[];
  loadStatus: string;
  currentAppId?: string;
  parentGroupId?: string;
  type?: GroupsType;
  onSelect(id: string): void;
}

export const GroupsLine: React.FC<GroupsLineProps> = ({
  groups,
  currentAppId,
  parentGroupId,
  loadStatus,
  type = GroupsType.GROUP,
  onSelect
}) => {
  const history = useHistory();
  const dispatch = useAppDispatch();
  const appState = useSelector((state: RootState) => state);
  const user = appState.user.user;

  const onActionClick = useGetActionByAccess();
  const onActionClickCollaborator = useGetActionByCollaboratorRole();

  const { t } = useTranslation();
  const { appId, groupId } = useParams<{ appId: string; groupId?: string }>();
  const [isOpen, setOpen] = useState(false);

  const [hoveringGroup, setHoveringGroup] = useState<string | null>(null);

  const sortedGroups = useMemo(
    () => [...groups].sort((a, b) => (a.settings?.position ?? 0) - (b.settings?.position ?? 0)),
    [groups]
  );

  const handleOpenModal = () => setOpen(true);
  const handleCloseModal = (groupId?: string) => {
    if (groupId) {
      if (type === GroupsType.GROUP && parentGroupId) {
        history.push(`/dashboard/${appId}/highlights/${parentGroupId}/${groupId}`);
      } else {
        history.push(
          `/dashboard/${appId}/${type === GroupsType.GROUP ? 'stories' : 'onboarding'}/${groupId}`
        );
      }

      dispatch(groupsSlice.actions.select(groupId));
    }

    setOpen(false);
  };

  const initialCroppedState = {
    dataUrl: null,
    blob: null
  };

  const [croppedImage, setCroppedImage] = useState<CropProps>(initialCroppedState);

  if (loadStatus === 'pending') {
    return (
      <div className={b({ showed: !!appId })}>
        <div className={b('groupsList')}>
          {Array.from(Array(5)).map((_, index) => (
            <GroupsLineLoadItem
              isSquared={type === GroupsType.ONBOARDING}
              key={`groupLoad-${index}`}
            />
          ))}
        </div>
      </div>
    );
  }

  const isShowCreateButton =
    (type === GroupsType.ONBOARDING && user.role === UserRole.ADMIN) || type === GroupsType.GROUP;

  return (
    <>
      <div className={b({ showed: !!appId })}>
        <div className={b('groupsList')}>
          {isShowCreateButton && (
            <button
              className={b('groupItem', { grey: true })}
              onClick={() => {
                onActionClickCollaborator(
                  type === GroupsType.GROUP
                    ? AppCollaborationFeatures.CREATE_STORIES
                    : AppCollaborationFeatures.CREATE_ONBOARDING,
                  () => {
                    onActionClick(
                      type === GroupsType.GROUP
                        ? AppFeatures.CREATE_STORIES_GROUP
                        : AppFeatures.CREATE_ONBOARDING_GROUP,
                      () => {
                        handleOpenModal();
                      }
                    );
                  }
                );
              }}
            >
              <span className={b('addGroup', { squared: type === GroupsType.ONBOARDING })}>
                <Icon className={b('addGroupIcon').toString()} name="add-large" variant="editor" />
              </span>
              <div className={b('groupTitle')}>
                {type === GroupsType.ONBOARDING
                  ? t('dashboard.header.addOnboarding')
                  : t('dashboard.header.addGroup')}
              </div>
            </button>
          )}

          {loadStatus === 'loaded' &&
            sortedGroups.map((group) => (
              <GroupListItem
                group={group}
                groupId={groupId}
                groupView={appState.appManager.current?.settings?.groupView?.web ?? undefined}
                hoveringGroup={hoveringGroup}
                isActive={groupId === group.id}
                key={`group-${group.id}`}
                setHoveringGroup={setHoveringGroup}
                onSelect={onSelect}
              />
            ))}
        </div>
      </div>
      {type === GroupsType.GROUP && (
        <CreateGroupModal
          clearCurrentImage={() => setCroppedImage(initialCroppedState)}
          currentAppId={currentAppId}
          currentImage={croppedImage}
          isOpen={isOpen}
          parentGroupId={parentGroupId}
          onClose={handleCloseModal}
          onImageLoaded={setCroppedImage}
        />
      )}
      {type === GroupsType.ONBOARDING && (
        <CreateOnboardingModal
          clearCurrentImage={() => setCroppedImage(initialCroppedState)}
          currentImage={croppedImage}
          isOpen={isOpen}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

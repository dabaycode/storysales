import React, { useState } from 'react';
import block from 'bem-cn';
import { useParams, useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AppCollaborationFeatures,
  CropProps,
  GroupsType,
  useGetActionByAccess,
  useGetActionByCollaboratorRole,
  groupsSlice
} from '@features';
import { AppFeatures } from '@features/user/consts';
import { Icon } from '@components';
import { CreateGroupModal } from '../CreateGroupModal/CreateGroupModal';
import { useAppDispatch } from '../../../../store';
import './AddGroup.scss';

const b = block('AddGroup');

interface AddGroupProps {
  type?: GroupsType;
}

const AddGroup: React.FC<AddGroupProps> = ({ type = GroupsType.GROUP }) => {
  const { appId, parentGroupId } = useParams<{
    appId: string;
    parentGroupId?: string;
  }>();

  const { t } = useTranslation();
  const history = useHistory();
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onActionClick = useGetActionByAccess();
  const onActionClickCollaborator = useGetActionByCollaboratorRole();

  const initialCroppedState = {
    dataUrl: null,
    blob: null
  };

  const [croppedImage, setCroppedImage] = useState<CropProps>(initialCroppedState);

  const handleOpenModal = () => setIsModalOpen(true);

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

    setIsModalOpen(false);
    setCroppedImage(initialCroppedState);
  };

  const handleCreateGroupClick = () => {
    onActionClickCollaborator(AppCollaborationFeatures.CREATE_GROUPS, () => {
      onActionClick(AppFeatures.CREATE_STORIES_GROUP, handleOpenModal);
    });
  };

  return (
    <>
      <button className={b()} onClick={handleCreateGroupClick}>
        <div className={b('circle')}>
          <Icon className={b('plus-icon').toString()} name="add-large" variant="editor" />
        </div>
        <p className={b('text')}>{t('dashboard.modals.addNewApp.addGroup')}</p>
      </button>

      <CreateGroupModal
        clearCurrentImage={() => setCroppedImage(initialCroppedState)}
        currentAppId={appId}
        currentImage={croppedImage}
        isOpen={isModalOpen}
        parentGroupId={parentGroupId}
        onClose={handleCloseModal}
        onImageLoaded={setCroppedImage}
      />
    </>
  );
};

export default AddGroup;

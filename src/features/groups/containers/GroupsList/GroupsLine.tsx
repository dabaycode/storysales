import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams, useHistory } from 'react-router-dom';
import './GroupsLine.scss';
import { useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import { useTranslation } from 'react-i18next';
import { CropProps } from '@features';
import { Icon, GroupAvatar } from '@components';
import { RootState, useAppDispatch } from '../../../../store';
import { CreateGroupModal } from '../CreateGroupModal/CreateGroupModal';
import { fetchGroups, groupsSlice } from '../../groupsSlice';
import { CropGroupImageModal } from '../CropGroupImageModal/CropGroupImageModal';

const b = block('GroupsLine');

export const GroupsLine: React.FunctionComponent = (props) => {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const groupsList = useSelector((store: RootState) => store.groups);
  const appState = useSelector((state: RootState) => state);
  const currentLocale = appState.appManager.currentLocale;

  const { t } = useTranslation();

  const { appId, groupId } = useParams<{ appId: string; groupId?: string }>();

  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (appState.appManager.current && currentLocale && appState.appManager.status === 'loaded') {
      dispatch(fetchGroups({ appId: appState.appManager.current as string }));
    }
  }, [dispatch, currentLocale, appState.appManager.current]);

  useEffect(() => {
    if (!groupId && groupsList.groups.length > 0 && appId === groupsList.appId) {
      history.push(`/dashboard/${appId}/stories/${groupsList.groups[0].id}`);
    }

    if (
      !groupId &&
      !groupsList.groups.length &&
      appId === groupsList.appId &&
      appState.user.user.isEmailConfirmed
    ) {
      setOpen(true);
    }
  }, [appId, groupId, groupsList.appId, groupsList.groups, appState.user.user, history]);

  const handleOpenModal = () => setOpen(true);
  const handleCloseModal = () => setOpen(false);

  const initialCroppedState = {
    dataUrl: null,
    blob: null
  };

  const [isCropOpen, setCropOpen] = useState<boolean>(false);
  const [originalImage, setOriginalImage] = useState<string | ArrayBuffer | null>(null);
  const [croppedImage, setCroppedImage] = useState<CropProps>(initialCroppedState);

  const openCrop = (image: string) => {
    setOriginalImage(image);
    setCropOpen(true);
    handleCloseModal();
  };

  const onCrop = (params: CropProps) => {
    setCroppedImage({
      dataUrl: params.dataUrl,
      blob: params.blob
    });
    setCropOpen(false);
    handleOpenModal();
  };

  const onSelect = (id: string) => {
    history.push(`/dashboard/${appId}/stories/${id}`);

    dispatch(groupsSlice.actions.select(id));
  };

  if (groupsList.status === 'pending') {
    return (
      <div className={b({ showed: !!appId })}>
        <div className={b('groupsList')}>
          <div className={b('groupItem', { noHover: true })}>
            <span className={b('addGroup', { noBackground: true })}>
              <Skeleton height={64} style={{ borderRadius: '50%' }} width={64} />
            </span>
            <div className={b('groupTitle')}>
              <Skeleton height={18} width={82} />
            </div>
          </div>

          <div className={b('groupItem', { noHover: true })}>
            <span className={b('addGroup', { noBackground: true })}>
              <Skeleton height={64} style={{ borderRadius: '50%' }} width={64} />
            </span>
            <div className={b('groupTitle')}>
              <Skeleton height={18} width={82} />
            </div>
          </div>

          <div className={b('groupItem', { noHover: true })}>
            <span className={b('addGroup', { noBackground: true })}>
              <Skeleton height={64} style={{ borderRadius: '50%' }} width={64} />
            </span>
            <div className={b('groupTitle')}>
              <Skeleton height={18} width={82} />
            </div>
          </div>

          <div className={b('groupItem', { noHover: true })}>
            <span className={b('addGroup', { noBackground: true })}>
              <Skeleton height={64} style={{ borderRadius: '50%' }} width={64} />
            </span>
            <div className={b('groupTitle')}>
              <Skeleton height={18} width={82} />
            </div>
          </div>

          <div className={b('groupItem', { noHover: true })}>
            <span className={b('addGroup', { noBackground: true })}>
              <Skeleton height={64} style={{ borderRadius: '50%' }} width={64} />
            </span>
            <div className={b('groupTitle')}>
              <Skeleton height={18} width={82} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={b({ showed: !!appId })}>
        <div className={b('groupsList')}>
          <button className={b('groupItem', { grey: true })} onClick={handleOpenModal}>
            <span className={b('addGroup')}>
              <Icon className={b('addGroupIcon').toString()} name="add-large" variant="editor" />
            </span>
            <div className={b('groupTitle')}>{t('dashboard.header.addGroup')}</div>
          </button>
          {groupsList.status === 'loaded' &&
            groupsList.groups.map((group) => (
              <div
                className={b('groupItem', { active: group.id === groupId })}
                key={group.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelect(group.id)}
                onKeyDown={() => onSelect(group.id)}
              >
                <GroupAvatar current={group.id === groupId} size="lg" src={group.image} />
                <div className={b('groupTitle')}>{group.title}</div>
              </div>
            ))}
        </div>
      </div>
      <CreateGroupModal
        clearCurrentImage={() => setCroppedImage(initialCroppedState)}
        currentImage={croppedImage}
        isOpen={isOpen}
        onClose={handleCloseModal}
        onImageLoaded={openCrop}
      />
      <CropGroupImageModal
        image={originalImage}
        isOpen={isCropOpen}
        onClose={() => setCropOpen(false)}
        onCrop={onCrop}
      />
    </>
  );
};

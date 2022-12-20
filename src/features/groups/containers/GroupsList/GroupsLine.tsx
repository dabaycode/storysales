import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams, useHistory } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CropProps, StoriesGroup } from '@features';
import { Icon, GroupAvatar } from '@components';
import { CreateGroupModal } from '../CreateGroupModal/CreateGroupModal';
import { RootState, useAppDispatch } from '../../../../store';
import { GroupsLineLoadItem } from './_components/GroupsLineLoadItem';
import './GroupsLine.scss';

const b = block('GroupsLine');

interface GroupsLineProps {
  groups: StoriesGroup[];
  loadStatus: string;
  currentAppId: string | null;
  redirectLink: string;
  type?: 'groups' | 'onboardings';
  onLoad(appId: string): void;
  onSelect(id: string): void;
}

export const GroupsLine: React.FC<GroupsLineProps> = ({
  groups,
  currentAppId,
  redirectLink,
  loadStatus,
  type = 'groups',
  onLoad,
  onSelect
}) => {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const appState = useSelector((state: RootState) => state);
  const currentLocale = appState.appManager.currentLocale;

  const { t } = useTranslation();

  const { appId, groupId } = useParams<{ appId: string; groupId?: string }>();

  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (appState.appManager.current && currentLocale && appState.appManager.status === 'loaded') {
      onLoad(appState.appManager.current);
    }
  }, [dispatch, currentLocale, appState.appManager]);

  useEffect(() => {
    if (!groupId && groups.length > 0 && appId === currentAppId) {
      history.push(redirectLink);
    }

    if (
      !groupId &&
      !groups.length &&
      appId === currentAppId &&
      appState.user.user.isEmailConfirmed
    ) {
      setOpen(true);
    }
  }, [appId, groupId, currentAppId, groups, appState.user.user, history]);

  const handleOpenModal = () => setOpen(true);
  const handleCloseModal = () => setOpen(false);

  const initialCroppedState = {
    dataUrl: null,
    blob: null
  };

  const [croppedImage, setCroppedImage] = useState<CropProps>(initialCroppedState);

  if (loadStatus === 'pending') {
    return (
      <div className={b({ showed: !!appId })}>
        <div className={b('groupsList')}>
          {Array.from(Array(5)).map(() => (
            <GroupsLineLoadItem isSquared={type === 'onboardings'} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={b({ showed: !!appId })}>
        <div className={b('groupsList')}>
          <button className={b('groupItem', { grey: true })} onClick={handleOpenModal}>
            <span className={b('addGroup', { squared: type === 'onboardings' })}>
              <Icon className={b('addGroupIcon').toString()} name="add-large" variant="editor" />
            </span>
            <div className={b('groupTitle')}>
              {type === 'onboardings'
                ? t('dashboard.header.addOnboarding')
                : t('dashboard.header.addGroup')}
            </div>
          </button>
          {loadStatus === 'loaded' &&
            groups.map((group) => (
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
        onImageLoaded={setCroppedImage}
      />
    </>
  );
};

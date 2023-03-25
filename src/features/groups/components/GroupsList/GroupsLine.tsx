import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams, useHistory } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CropProps, GroupsType, StoriesGroup } from '@features';
import { Icon, GroupAvatar } from '@components';
import { CreateGroupModal } from '../CreateGroupModal/CreateGroupModal';
import { RootState, useAppDispatch } from '../../../../store';
import { CreateOnboardingModal } from '../CreateOnboardingModal';
import { GroupsLineLoadItem } from './_components/GroupsLineLoadItem';
import './GroupsLine.scss';

const b = block('GroupsLine');

interface GroupsLineProps {
  groups: StoriesGroup[];
  loadStatus: string;
  currentAppId: string | null;
  redirectLink: string;
  type?: GroupsType;
  onLoad(appId: string): void;
  onSelect(id: string): void;
}

export const GroupsLine: React.FC<GroupsLineProps> = ({
  groups,
  currentAppId,
  redirectLink,
  loadStatus,
  type = GroupsType.GROUP,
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

  const [hoveringGroup, setHoveringGroup] = useState<string | null>(null);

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

  const getGroupImage = (currentGroup: StoriesGroup, groupsType: GroupsType, image: string) => {
    if (groupsType === GroupsType.ONBOARDING) {
      if (currentGroup.id === groupId || hoveringGroup === currentGroup.id) {
        return `${process.env.REACT_APP_SITE_URL}/images/onboarding-active.svg`;
      }
      return `${process.env.REACT_APP_SITE_URL}/images/onboarding-default.svg`;
    }

    return image;
  };

  return (
    <>
      <div className={b({ showed: !!appId })}>
        <div className={b('groupsList')}>
          <button className={b('groupItem', { grey: true })} onClick={handleOpenModal}>
            <span className={b('addGroup', { squared: type === GroupsType.ONBOARDING })}>
              <Icon className={b('addGroupIcon').toString()} name="add-large" variant="editor" />
            </span>
            <div className={b('groupTitle')}>
              {type === GroupsType.ONBOARDING
                ? t('dashboard.header.addOnboarding')
                : t('dashboard.header.addGroup')}
            </div>
          </button>
          {loadStatus === 'loaded' &&
            groups.map((group) => (
              <div
                className={b('groupItem', {
                  active: group.id === groupId
                })}
                key={group.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelect(group.id)}
                onKeyDown={() => onSelect(group.id)}
              >
                <GroupAvatar
                  current={group.id === groupId}
                  image={getGroupImage(group, type, group.image)}
                  isSquared={type === GroupsType.ONBOARDING}
                  size="lg"
                  onMouseEnter={() => setHoveringGroup(group.id)}
                  onMouseLeave={() => setHoveringGroup(null)}
                />
                <div className={b('groupTitle')}>{group.title}</div>
              </div>
            ))}
        </div>
      </div>
      {type === GroupsType.GROUP && (
        <CreateGroupModal
          clearCurrentImage={() => setCroppedImage(initialCroppedState)}
          currentImage={croppedImage}
          isOpen={isOpen}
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

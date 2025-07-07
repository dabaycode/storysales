import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { GroupsType } from '@features/groups';
import { useTranslation } from 'react-i18next';
import { FreshButton } from '@components/_fresh';
import { IconCarousel, IconHighlights, IconPopVideo } from '@components';
import './CreateGroupForm.scss';

const b = block('CreateGroupForm');

interface CreateGroupFormProps {
  onGroupChange?: (group: GroupsType) => void;
}

export const CreateGroupForm: React.FC<CreateGroupFormProps> = (props) => {
  const [groupType, setGroupType] = useState<GroupsType>(GroupsType.PARENT_GROUP);
  const [imagesLoaded, setImagesLoaded] = useState<{ [key: string]: boolean }>({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { t } = useTranslation();

  const { onGroupChange } = props;

  const imageUrls: Partial<Record<GroupsType, string>> = {
    [GroupsType.PARENT_GROUP]: '/images/group-preview-highlights.png',
    [GroupsType.CAROUSEL]: '/images/group-preview-carousel.png',
    [GroupsType.PREVIEW_WIDGET]: '/images/group-preview-pop-video.png'
  };

  useEffect(() => {
    const preloadImages = () => {
      Object.entries(imageUrls).forEach(([type, url]) => {
        const img = new Image();
        img.onload = () => {
          setImagesLoaded((prev) => ({ ...prev, [type]: true }));
        };
        img.src = url as string;
      });
    };

    preloadImages();
  }, []);

  const handleGroupSelect = (group: GroupsType) => {
    if (group === groupType) return;

    setIsTransitioning(true);

    setTimeout(() => {
      setGroupType(group);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 200);
  };

  useEffect(() => {
    onGroupChange?.(groupType);
  }, [groupType]);

  const renderGroupPreview = () => {
    const currentImageUrl = imageUrls[groupType];
    const isImageLoaded = imagesLoaded[groupType];

    if (!currentImageUrl) {
      return null;
    }

    return (
      <div
        className={b('groupPreviewItem', {
          loaded: isImageLoaded,
          transitioning: isTransitioning
        })}
      >
        {isImageLoaded && <img className={b('groupPreviewImage')} src={currentImageUrl} />}
      </div>
    );
  };

  return (
    <div className={b()}>
      <div className={b('groupSelect')}>
        <FreshButton
          className={b('groupSelectButton')}
          color={groupType === GroupsType.PARENT_GROUP ? 'pink' : 'grey'}
          leftIcon={
            <IconHighlights
              className={b('icon', { strokeBlack: groupType !== GroupsType.PARENT_GROUP })}
            />
          }
          size="sm"
          text={t('dashboard.modals.addNewApp.highlights')}
          onClick={() => handleGroupSelect(GroupsType.PARENT_GROUP)}
        />
        <FreshButton
          className={b('groupSelectButton')}
          color={groupType === GroupsType.CAROUSEL ? 'pink' : 'grey'}
          leftIcon={
            <IconCarousel className={b('icon', { fillWhite: groupType === GroupsType.CAROUSEL })} />
          }
          size="sm"
          text={t('dashboard.modals.addNewApp.carousel')}
          onClick={() => handleGroupSelect(GroupsType.CAROUSEL)}
        />
        <FreshButton
          className={b('groupSelectButton')}
          color={groupType === GroupsType.PREVIEW_WIDGET ? 'pink' : 'grey'}
          leftIcon={
            <IconPopVideo
              className={b('icon', { fillWhite: groupType === GroupsType.PREVIEW_WIDGET })}
            />
          }
          size="sm"
          text={t('dashboard.modals.addNewApp.popVideo')}
          onClick={() => handleGroupSelect(GroupsType.PREVIEW_WIDGET)}
        />
      </div>
      <div className={b('groupPreview')}>{renderGroupPreview()}</div>
    </div>
  );
};

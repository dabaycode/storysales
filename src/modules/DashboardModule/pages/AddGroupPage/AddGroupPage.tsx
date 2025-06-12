import React, { useState } from 'react';
import { CreateGroupContainer, CropProps } from '@features';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import './AddGroupPage.scss';

const b = block('AddGroupPage');

interface AddGroupPageProps {
  currentAppId: string;
  onGroupCreated: (groupId: string) => void;
}

export const AddGroupPage: React.FC<AddGroupPageProps> = ({ currentAppId, onGroupCreated }) => {
  const { t } = useTranslation();

  const initialCroppedState = {
    dataUrl: null,
    blob: null
  };

  const [croppedImage, setCroppedImage] = useState<CropProps>(initialCroppedState);

  return (
    <div className={b()}>
      <CreateGroupContainer
        className={b('container')}
        clearCurrentImage={() => setCroppedImage(croppedImage)}
        currentAppId={currentAppId}
        currentImage={croppedImage}
        defaultName={t('dashboard.start.firstGroup')}
        onClose={onGroupCreated}
        onImageLoaded={setCroppedImage}
      />
    </div>
  );
};

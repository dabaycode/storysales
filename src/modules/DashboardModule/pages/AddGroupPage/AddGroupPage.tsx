import React, { useState } from 'react';
import { CreateGroupContainer, CropProps } from '@features';
import block from 'bem-cn';
import './AddGroupPage.scss';

const b = block('AddGroupPage');

interface AddGroupPageProps {
  currentAppId: string;
  onGroupCreated: (groupId: string) => void;
}

export const AddGroupPage: React.FC<AddGroupPageProps> = ({ currentAppId, onGroupCreated }) => {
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
        onClose={onGroupCreated}
        onImageLoaded={setCroppedImage}
      />
    </div>
  );
};

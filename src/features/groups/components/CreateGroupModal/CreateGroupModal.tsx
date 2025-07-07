import React from 'react';
import { CreateGroupContainer, CropProps } from '@features';
import { FreshModal } from '@components/_fresh';

interface Props {
  isOpen: boolean;
  currentImage: CropProps;
  currentAppId?: string;
  parentGroupId?: string;
  onClose(groupId?: string): void;
  clearCurrentImage(): void;
  onImageLoaded(params: CropProps): void;
}

export const CreateGroupModal: React.FC<Props> = (props) => {
  const {
    isOpen,
    currentImage,
    currentAppId,
    parentGroupId,
    onClose,
    onImageLoaded,
    clearCurrentImage
  } = props;

  return (
    <FreshModal isOpen={isOpen} onClose={() => onClose()}>
      <CreateGroupContainer
        clearCurrentImage={clearCurrentImage}
        currentAppId={currentAppId}
        currentImage={currentImage}
        parentGroupId={parentGroupId}
        onClose={onClose}
        onImageLoaded={onImageLoaded}
      />
    </FreshModal>
  );
};

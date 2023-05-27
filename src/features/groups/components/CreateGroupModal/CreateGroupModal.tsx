import React from 'react';
import { CreateGroupContainer, CropProps } from '@features';
import { FreshModal } from '@components/_fresh';

interface Props {
  isOpen: boolean;
  onClose(): void;
  currentImage: CropProps;
  clearCurrentImage(): void;
  onImageLoaded(params: CropProps): void;
}

export const CreateGroupModal: React.FC<Props> = (props) => {
  const { isOpen, currentImage, onClose, onImageLoaded, clearCurrentImage } = props;

  return (
    <FreshModal isOpen={isOpen} onClose={onClose}>
      <CreateGroupContainer
        clearCurrentImage={clearCurrentImage}
        currentImage={currentImage}
        onClose={onClose}
        onImageLoaded={onImageLoaded}
      />
    </FreshModal>
  );
};

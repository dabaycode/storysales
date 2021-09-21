import React, { useState, useEffect, useRef } from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import Cropper from 'react-cropper';
import { FormGroup, FormLabel, Input, Modal, ModalTitle, DropArea } from '@components';
import { Button } from '@custom';
import 'cropperjs/dist/cropper.css';

import './CropGroupImageModal.scss';

interface CropProps {
  dataUrl: string | null;
  blob: Blob | null;
}

interface Props {
  isOpen: boolean;
  onClose(): void;
  onCrop(params: CropProps): void;
  image: string | ArrayBuffer | null;
}

const b = block('CropGroupImageModal');

export const CropGroupImageModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose, onCrop, image } = props;
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const cropperRef = useRef<HTMLImageElement>(null);

  const handleCropImage = () => {
    const imageElement: any = cropperRef?.current;
    const cropper: any = imageElement?.cropper;

    const croppedImage = cropper.getCroppedCanvas({
      minWidth: 100,
      minHeight: 100,
      maxWidth: 300,
      maxHeight: 300
    });

    const dataUrl = croppedImage.toDataURL();

    croppedImage.toBlob((blob: Blob) => {
      onCrop({ dataUrl, blob });
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <ModalTitle centered>Crop group image</ModalTitle>

        <Cropper
          aspectRatio={1 / 1}
          background={false}
          className={b('cropContainer')}
          guides={false}
          minCropBoxHeight={50}
          minCropBoxWidth={50}
          ref={cropperRef}
          src={image as string}
          style={{ height: 300, width: 300 }}
          viewMode={1}
        />

        <Button block disabled={buttonDisabled} text="Crop image" onClick={handleCropImage} />
      </div>
    </Modal>
  );
};

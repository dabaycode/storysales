import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { FormGroup, FormLabel, Input, Modal, ModalTitle, DropArea } from '@components';
import { Button } from '@custom';
import { fetchCreateGroup } from '../../groupsListSlice';
import { useAppDispatch } from '../../../../store';
import './CreateGroupModal.scss';

const b = block('CreateGroupModal');

interface CropProps {
  dataUrl: string | null;
  blob: Blob | null;
}

interface Props {
  isOpen: boolean;
  onClose(): void;
  currentImage: CropProps;
  onImageLoaded(image: string | ArrayBuffer | null): void;
}

interface State {
  name: string;
  image: string | ArrayBuffer | null;
}

const initialState: State = {
  name: '',
  image: null
};

export const CreateGroupModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, currentImage, onClose, onImageLoaded } = props;
  const imageFiles = React.useRef<File[] | null>(null);
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  // region form
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [groupForm, setGroupForm] = useState(initialState);

  useEffect(() => {
    if (groupForm.name.trim().length !== 0 && currentImage.dataUrl) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [groupForm, currentImage]);

  useEffect(() => {
    if (!isOpen) {
      setGroupForm(initialState);
    }
  }, [isOpen]);

  const handleChangeName = ({ value }: { value: string }) => {
    setGroupForm({ ...groupForm, name: value });
  };

  const handleCreateGroup = () => {
    if (currentImage) {
      dispatch(
        fetchCreateGroup({
          appId,
          name: groupForm.name,
          image: currentImage.blob
        })
      );
    }
    setGroupForm(initialState);
    onClose();
  };

  const handleFileChange = (files: File[]) => {
    imageFiles.current = files;

    const reader = new FileReader();

    reader.readAsDataURL(files[0]);

    reader.onload = () => {
      onImageLoaded(reader.result);
    };
  };
  // endregion

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className={b()}>
          <ModalTitle centered>Add new story group</ModalTitle>
          <DropArea
            className={`${b('drop-area')}`}
            currentImage={currentImage.dataUrl}
            handleFileChange={handleFileChange}
          />
          <FormGroup>
            <FormLabel required>Group name</FormLabel>
            <Input
              fieldName="name"
              placeholder="Enter app name"
              type="text"
              value={groupForm.name}
              onChange={handleChangeName}
            />
          </FormGroup>
          <Button block disabled={buttonDisabled} text="Add group" onClick={handleCreateGroup} />
        </div>
      </Modal>
    </>
  );
};

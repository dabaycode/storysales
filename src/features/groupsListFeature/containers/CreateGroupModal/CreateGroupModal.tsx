import React, { useState } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { FormGroup, FormLabel, Input, Modal, ModalTitle, DropArea } from '@components';
import { Button } from '@custom';
import { fetchCreateGroup } from '../../groupsListSlice';
import { useAppDispatch } from '../../../../store';
import './CreateGroupModal.scss';

const b = block('CreateGroupModal');

interface Props {
  isOpen: boolean;
  onClose(): void;
}

interface State {
  name: string;
  image: File | null;
}

const initialState: State = {
  name: '',
  image: null
};

export const CreateGroupModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose } = props;
  const imageFiles = React.useRef<File[] | null>(null);
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  // region form
  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [groupForm, setGroupForm] = React.useState(initialState);
  const [image, setImage] = useState<string | ArrayBuffer | null>(null);

  React.useEffect(() => {
    if (groupForm.name.trim().length !== 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [groupForm]);

  const handleChangeName = ({ value }: { value: string }) => {
    setGroupForm({ ...groupForm, name: value });
  };

  const handleCreateGroup = () => {
    dispatch(
      fetchCreateGroup({
        appId,
        name: groupForm.name,
        image: imageFiles.current ? imageFiles.current[0] : null
      })
    );
    setGroupForm(initialState);
    onClose();
  };

  const handleFileChange = (files: File[]) => {
    imageFiles.current = files;

    const reader = new FileReader();

    reader.readAsDataURL(files[0]);

    reader.onload = function () {
      setImage(reader.result);
    };
  };
  // endregion

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <ModalTitle centered>Add new story group</ModalTitle>
        <DropArea
          className={`${b('drop-area')}`}
          currentImage={image}
          handleFileChange={handleFileChange}
        />
        <FormGroup>
          <FormLabel required>Group name</FormLabel>
          <Input
            fieldName="name"
            placeholder="Enter app name"
            type="text"
            onChange={handleChangeName}
          />
        </FormGroup>
        <Button block disabled={buttonDisabled} text="Add group" onClick={handleCreateGroup} />
      </div>
    </Modal>
  );
};

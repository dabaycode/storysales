import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { FormGroup, FormLabel, Input, Modal, ModalTitle } from '@components';
import { Button } from '@custom';
import { fetchCreateGroup } from '../../groupsListSlice';
import { useAppDispatch } from '../../../../store';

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
  const imageInputRef = React.useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  // region form
  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [groupForm, setGroupForm] = React.useState(initialState);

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
    if (imageInputRef.current && imageInputRef.current.files) {
      dispatch(
        fetchCreateGroup({
          appId,
          name: groupForm.name,
          image: imageInputRef.current.files[0]
        })
      );
      setGroupForm(initialState);
      onClose();
    }
  };
  // endregion

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <ModalTitle centered>Add new story group</ModalTitle>
        <input ref={imageInputRef} type="file" />
        <FormGroup>
          <FormLabel required>Group name</FormLabel>
          <Input
            fieldName="name"
            placeholder="Enter app name"
            type="text"
            onChange={handleChangeName}
          />
        </FormGroup>
        <Button disabled={buttonDisabled} text="Add group" onClick={handleCreateGroup} />
      </div>
    </Modal>
  );
};

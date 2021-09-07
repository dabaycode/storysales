import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { FormGroup, FormLabel, Input, Modal, ModalTitle } from '@components';
import { Button } from '@custom';
import { useAppDispatch } from '../../../../store';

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

export const InviteCollaboratorModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose } = props;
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
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalTitle centered>Invite collaborator</ModalTitle>
      <FormGroup>
        <FormLabel required>Collaborator Email</FormLabel>
        <Input fieldName="email" placeholder="Email" type="text" onChange={handleChangeName} />
      </FormGroup>
      <Button disabled={buttonDisabled} text="Invite collaborator" onClick={handleCreateGroup} />
    </Modal>
  );
};

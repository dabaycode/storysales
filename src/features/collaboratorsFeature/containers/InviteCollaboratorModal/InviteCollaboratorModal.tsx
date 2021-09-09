import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { FormGroup, FormLabel, Input, Modal, ModalTitle } from '@components';
import { Button } from '@custom';
import { useAppDispatch } from '../../../../store';
import { fetchCreateCollaborator } from '../../collaboratorsSlice';

interface Props {
  isOpen: boolean;
  onClose(): void;
}

interface State {
  collaboratorEmail: string;
  role: string;
}

const initialState: State = {
  collaboratorEmail: '',
  role: ''
};

export const InviteCollaboratorModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose } = props;
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  // region form
  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [collaboratorForm, setCollaboratorForm] = React.useState(initialState);

  React.useEffect(() => {
    if (collaboratorForm.collaboratorEmail.trim().length !== 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [collaboratorForm]);

  const handleChangeEmail = ({ value }: { value: string }) => {
    setCollaboratorForm({ ...collaboratorForm, collaboratorEmail: value });
  };

  const handleSelectRole = (role: string) => () => {
    setCollaboratorForm({ ...collaboratorForm, role });
  };

  const handleSend = () => {
    dispatch(fetchCreateCollaborator({ appId, ...collaboratorForm }));
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalTitle centered>Invite collaborator</ModalTitle>
      <FormGroup>
        <FormLabel required>Collaborator Email</FormLabel>
        <Input fieldName="email" placeholder="Email" type="text" onChange={handleChangeEmail} />
      </FormGroup>
      <FormGroup>
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
        <label htmlFor="">
          <input name="role" type="radio" value="admin" onClick={handleSelectRole('admin')} />
        </label>
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
        <label htmlFor="">
          <input name="role" type="radio" value="creator" onClick={handleSelectRole('creator')} />
        </label>
      </FormGroup>
      <Button disabled={buttonDisabled} text="Invite collaborator" onClick={handleSend} />
    </Modal>
  );
};

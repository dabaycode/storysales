import React from 'react';
import block from 'bem-cn';
import { FormGroup, FormLabel, Input, Modal, ModalTitle } from '@components';
import { Button } from '@custom';
import { fetchCreateGroup } from '../../groupsListSlice';
import { useAppDispatch } from '../../../../store';

const b = block('CreateGroupModal');

interface Props {
  isOpen: boolean;
  onClose(): void;
}

export const CreateGroupModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose } = props;
  const dispatch = useAppDispatch();

  // region form
  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [groupForm, setGroupForm] = React.useState({
    name: '',
    img: 'image'
  });

  React.useEffect(() => {
    if (groupForm.name.trim().length !== 0 && groupForm.img.trim().length !== 0) {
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
        id: Math.floor(Math.random() * (Math.floor(1000) - Math.ceil(50) + 1)) + Math.ceil(50),
        name: groupForm.name,
        image: 'https://loremflickr.com/64/64'
      })
    );
  };
  // endregion

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={b()}>
        <ModalTitle centered>Add new story group</ModalTitle>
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

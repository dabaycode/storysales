import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { DateTime } from 'luxon';
import { useTranslation } from 'react-i18next';
import { FormGroup, FormLabel } from '@components';
import {
  FreshModal,
  FreshModalTitle,
  FreshButton,
  FreshInput,
  FreshDropArea
} from '@components/fresh';
import { fetchCreateGroup } from '../../groupsListSlice';
import { CropProps } from '../../../storiesGroupFeature/types';
import { useAppDispatch } from '../../../../store';
import './CreateGroupModal.scss';

const b = block('CreateGroupModal');

interface Props {
  isOpen: boolean;
  onClose(): void;
  currentImage: CropProps;
  clearCurrentImage(): void;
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
  const { isOpen, currentImage, onClose, onImageLoaded, clearCurrentImage } = props;
  const imageFiles = React.useRef<File[] | null>(null);
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  const { t } = useTranslation();

  // region form

  const [isInvalid, setInvalid] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [groupForm, setGroupForm] = useState(initialState);

  useEffect(() => {
    if (groupForm.name.trim().length !== 0 && currentImage.dataUrl) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [groupForm, currentImage]);

  const handleChangeName = ({ value }: { value: string }) => {
    if (value) {
      setInvalid(false);
    } else {
      setInvalid(true);
    }
    setGroupForm({ ...groupForm, name: value });
  };

  const handleCreateGroup = () => {
    if (currentImage) {
      dispatch(
        fetchCreateGroup({
          appId,
          name: groupForm.name,
          image: currentImage.blob,
          startTime: DateTime.now().set({ hour: 0, minute: 0 }).toMillis().toString()
        })
      );

      setGroupForm(initialState);
      clearCurrentImage();
      onClose();
    }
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
      <FreshModal isOpen={isOpen} onClose={onClose}>
        <div className={b()}>
          <FreshModalTitle>{t('dashboard.modals.addNewGroup.title')}</FreshModalTitle>
          <FreshDropArea
            className={`${b('dropArea')}`}
            currentImage={currentImage.dataUrl}
            handleFileChange={handleFileChange}
          />
          <FormGroup>
            <FormLabel invalid={isInvalid} isBlack>
              {t('dashboard.modals.addNewGroup.groupName')}
            </FormLabel>
            <FreshInput
              fieldName="name"
              invalid={isInvalid}
              placeholder={t('dashboard.modals.addNewGroup.groupNamePlaceholder')}
              type="text"
              value={groupForm.name}
              onChange={handleChangeName}
            />
          </FormGroup>
          <FreshButton
            className={b('btn')}
            disabled={buttonDisabled}
            text={t('dashboard.modals.addNewGroup.addBtn')}
            onClick={handleCreateGroup}
          />
        </div>
      </FreshModal>
    </>
  );
};

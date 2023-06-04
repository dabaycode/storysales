import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { DateTime } from 'luxon';
import { useTranslation } from 'react-i18next';
import { CropProps, fetchCreateOnboarding } from '@features';
import { FormGroup, FormLabel } from '@components';
import { FreshModal, FreshModalTitle, FreshButton, FreshInput } from '@components/_fresh';
import { useAppDispatch } from '../../../../store';
import './CreateTemplateModal.scss';

const b = block('CreateTemplateModal');

interface Props {
  isOpen: boolean;
  onClose(): void;
  currentImage: CropProps;
  clearCurrentImage(): void;
}

interface State {
  name: string;
  image: string | null;
}

const initialState: State = {
  name: '',
  image: null
};

export const CreateTemplateModal: React.FC<Props> = (props) => {
  const { isOpen, currentImage, onClose, clearCurrentImage } = props;
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  const { t } = useTranslation();

  const [isInvalid, setInvalid] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [groupForm, setGroupForm] = useState(initialState);

  useEffect(() => {
    if (groupForm.name.trim().length !== 0) {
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
        fetchCreateOnboarding({
          appId,
          name: groupForm.name,
          image: null,
          startTime: DateTime.now().set({ hour: 0, minute: 0 }).toMillis().toString()
        })
      );

      setGroupForm(initialState);
      clearCurrentImage();
      onClose();
    }
  };

  return (
    <>
      <FreshModal isOpen={isOpen} onClose={onClose}>
        <div className={b()}>
          <FreshModalTitle>{t('dashboard.modals.addNewTemplate.title')}</FreshModalTitle>
          <div className={b('imageContainer')}>
            <img
              alt=""
              className={b('image')}
              src={`${process.env.REACT_APP_SITE_URL}/images/onboarding-active.svg`}
            />
          </div>
          <FormGroup>
            <FormLabel invalid={isInvalid} isBlack>
              {t('dashboard.modals.addNewTemplate.templateName')}
            </FormLabel>
            <FreshInput
              fieldName="name"
              invalid={isInvalid}
              placeholder={t('dashboard.modals.addNewTemplate.templateNamePlaceholder')}
              type="text"
              value={groupForm.name}
              onChange={handleChangeName}
            />
          </FormGroup>
          <FormGroup>
            <FormLabel isBlack>
              {t('dashboard.modals.addNewTemplate.templateDescription')}
            </FormLabel>
            <FreshInput
              fieldName="name"
              invalid={isInvalid}
              placeholder={t('dashboard.modals.addNewTemplate.templateDescriptionPlaceholder')}
              type="text"
              value={groupForm.name}
              onChange={handleChangeName}
            />
          </FormGroup>
          <FreshButton
            className={b('btn')}
            disabled={buttonDisabled}
            text={t('dashboard.modals.addNewTemplate.addBtn')}
            onClick={handleCreateGroup}
          />
        </div>
      </FreshModal>
    </>
  );
};

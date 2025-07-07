import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import './CreateAppWithGroupContainer.scss';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { fetchCreateGroup } from '@features';
import { GroupsType } from '@features/groups/types';
import { FormGroup, FormLabel } from '@components';
import { FreshModalTitle, FreshInput, FreshButton } from '@components/_fresh';
import { appsManagerSlice, fetchCreateApp } from '../../appsManagerSlice';
import { FormState } from '../../types';
import { CreateGroupForm } from './_components';

const b = block('CreateAppWithGroupContainer');

interface Props {
  className?: string;
  title?: string;
  setOpenModal?: (param: boolean) => void;
}

const NAME_MAX_LENGTH = 20;

type InputEvent = { value: string; fieldName: string };

const initFormState: FormState = {
  name: '',
  localization: {
    default: 'en',
    languages: ['en']
  }
};

export const CreateAppWithGroupContainer: React.FC<Props> = (props) => {
  const { className, title, setOpenModal } = props;
  const [formState, setFormState] = useState<FormState>(initFormState);
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [groupType, setGroupType] = useState<GroupsType>(GroupsType.PARENT_GROUP);

  const isFirstUsing = useSelector((store: RootState) => store.appManager.isFirstUsing);

  const history = useHistory();
  const { t } = useTranslation();

  useEffect(() => {
    if (String(formState.name).trim().length !== 0 && formState.name.length <= NAME_MAX_LENGTH) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [formState]);

  const dispatch = useAppDispatch();

  const handleChange = ({ value, fieldName }: InputEvent) =>
    setFormState({ ...formState, [fieldName]: value });

  const getGroupTitle = (currentGroupType: GroupsType) => {
    if (currentGroupType === GroupsType.PARENT_GROUP) {
      return t('dashboard.modals.addNewApp.highlights');
    }
    if (currentGroupType === GroupsType.CAROUSEL) {
      return t('dashboard.modals.addNewApp.carousel');
    }
    if (currentGroupType === GroupsType.PREVIEW_WIDGET) {
      return t('dashboard.modals.addNewApp.popVideo');
    }
    return '';
  };

  const handleCreate = () => {
    setButtonDisabled(true);

    dispatch(fetchCreateApp(formState))
      .unwrap()
      .then((appId) => {
        if (isFirstUsing) {
          dispatch(appsManagerSlice.actions.setIsFirstUsing(false));
        }

        if (appId) {
          dispatch(
            fetchCreateGroup({
              name: `${getGroupTitle(groupType)} #1`,
              image: null,
              appId,
              type: groupType,
              position: 0
            })
          ).then(() => {
            if (groupType === GroupsType.PREVIEW_WIDGET) {
              history.push(`/dashboard/${appId}/popvideo`);
            } else if (groupType === GroupsType.CAROUSEL) {
              history.push(`/dashboard/${appId}/carousel`);
            } else if (groupType === GroupsType.PARENT_GROUP) {
              history.push(`/dashboard/${appId}/highlights`);
            }

            setFormState(initFormState);

            if (setOpenModal) {
              setOpenModal(false);
            }
          });
        } else {
          history.push(`/dashboard`);
          setFormState(initFormState);

          if (setOpenModal) {
            setOpenModal(false);
          }
        }
      });
  };

  return (
    <div className={className}>
      <FreshModalTitle>{title ?? t('dashboard.modals.addNewApp.title')}</FreshModalTitle>
      <div className={b()}>
        <FormGroup>
          <div className={b('labelContainer')}>
            <FormLabel className={b('lableTitle').toString()}>
              {t('dashboard.modals.addNewApp.appName')}
            </FormLabel>
            <p className={b('labelInfo', { red: formState.name.length >= NAME_MAX_LENGTH })}>
              {t('dashboard.modals.max')} {NAME_MAX_LENGTH}
            </p>
          </div>
          <FreshInput
            fieldName="name"
            invalid={formState.name.length >= NAME_MAX_LENGTH}
            placeholder={t('dashboard.modals.addNewApp.appNamePlaceholder')}
            type="text"
            value={formState.name}
            onChange={handleChange}
          />
        </FormGroup>
        <CreateGroupForm onGroupChange={setGroupType} />
      </div>
      <FreshButton
        className={b('btn')}
        disabled={buttonDisabled}
        text={t('dashboard.modals.addNewApp.continue')}
        onClick={handleCreate}
      />
    </div>
  );
};

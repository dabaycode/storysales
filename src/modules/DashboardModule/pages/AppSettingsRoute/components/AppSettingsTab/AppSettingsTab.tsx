import React, { useState, useEffect } from 'react';
import { Field, reduxForm, Form } from 'redux-form';
import block from 'bem-cn';
import cn from 'classnames';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { informSlice } from '@features';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators } from '@utils';
import { Button } from '@custom';
import { IconSave, InputGroup, Output, IconSaveFresh } from '@components';
import { FreshButton, FreshInput, FreshOutput } from '@components/fresh';
import { RootState, useAppDispatch } from '../../../../../../store';
import {
  fetchUpdateApp,
  fetchRemoveApp
} from '../../../../../../features/appsManagerSlice/appsManagerSlice';
import { DeleteAppModal } from '../../../../../../features/appsManagerSlice/containers/DeleteAppModal/DeleteAppModal';

import './AppSettingsTab.scss';

interface FormProps {
  name: string | null;
}

const b = block('AppSettingsTab');
const s = block('SettingsTab');

export const AppSettingsTab = () => {
  const initialFormData = {
    name: null
  };

  const dispatch = useAppDispatch();
  const history = useHistory();

  const [isDeleteOpen, setDeleteOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormProps>(initialFormData);

  const appState = useSelector((state: RootState) => state);
  const app = appState.appManager;

  useEffect(() => {
    setFormData({ name: app.name });
  }, [app]);

  const handleChange = ({ fieldName, value }: any) => {
    setFormData((prevState) => ({ ...prevState, [fieldName]: value }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (app) {
      dispatch(
        fetchUpdateApp({
          id: app.current as string,
          title: formData.name as string
        })
      ).then((res) => {
        dispatch(
          informSlice.actions.addMessage({
            type: 'success',
            text: 'Update successful'
          })
        );
      });
    }
  };

  const handleDeleteApp = () => {
    if (app) {
      dispatch(
        fetchRemoveApp({
          id: app.current as string
        })
      ).then((res) => {
        setDeleteOpen(false);
        history.push(`/dashboard`);
      });
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className={s('formHeader')}>
          <h1 className={s('formHeaderTitle')}>{app.name}</h1>

          <FreshButton
            disabled={!formData.name}
            leftIcon={IconSaveFresh}
            size="md"
            text="Save settings"
            type="submit"
          />
        </div>

        <div className={s('formColumn')}>
          <div className={s('filedSet')}>
            <div className={s('fieldGroup')}>
              <p className={s('fieldLabel')}>App name</p>

              <FreshInput
                fieldName="name"
                invalid={!formData.name}
                placeholder="Application Name"
                type="text"
                value={formData.name as string}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className={s('filedSet')}>
            <div className={s('fieldGroup')}>
              <p className={s('fieldLabel')}>SDK token</p>

              <FreshOutput className={`${b('descGroup')}`} isCopy value={app.sdkToken} />

              <p className={b('desc')}>Use this token to setup SDKs.</p>
            </div>
          </div>

          <a
            className={cn(`${s('link')}`)}
            role="button"
            tabIndex={0}
            onClick={() => setDeleteOpen(true)}
            onKeyDown={() => setDeleteOpen(true)}
          >
            Delete app
          </a>
        </div>
      </form>

      <DeleteAppModal
        handleDeleteApp={handleDeleteApp}
        isOpen={isDeleteOpen}
        title={formData.name as string}
        onClose={() => setDeleteOpen(false)}
      />
    </>
  );
};

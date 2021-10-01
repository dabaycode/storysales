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
import { IconSave, InputGroup, Output } from '@components';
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

  const handleChangeName = (event: any) => {
    setFormData((prevState) => ({ ...prevState, name: event.target.value }));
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
      <SettingsTabLayout title="App Settings">
        <form onSubmit={handleSubmit}>
          <InputGroup
            input={{ name: 'name', value: formData.name as string }}
            invalid={!formData.name}
            label="App name*"
            placeholder="App name"
            type="text"
            onChange={handleChangeName}
          />
          <Output className={`${b('descGroup')}`} isCopy label="SDK token" value={app.sdkToken} />
          <p className={b('desc')}>Use this token to setup SDKs.</p>

          <div className={b('controls')}>
            <a
              className={cn(`${s('link')}`, `${b('link')}`)}
              role="button"
              tabIndex={0}
              onClick={() => setDeleteOpen(true)}
              onKeyDown={() => setDeleteOpen(true)}
            >
              Delete app
            </a>

            <Button
              color="pink"
              disabled={!formData.name}
              leftIcon={IconSave}
              text="Save settings"
              type="submit"
            />
          </div>
        </form>
      </SettingsTabLayout>

      <DeleteAppModal
        handleDeleteApp={handleDeleteApp}
        isOpen={isDeleteOpen}
        title={formData.name as string}
        onClose={() => setDeleteOpen(false)}
      />
    </>
  );
};

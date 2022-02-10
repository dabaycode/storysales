import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { IconSaveFresh } from '@components';
import { FreshButton, FreshInput, FreshOutput } from '@components/fresh';
import { RootState, useAppDispatch } from '../../../../../../store';
import {
  fetchUpdateApp,
  fetchRemoveApp
} from '../../../../../../features/appsManagerSlice/appsManagerSlice';
import { DeleteAppModal } from '../../../../../../features/appsManagerSlice/containers/DeleteAppModal/DeleteAppModal';
import { GroupViewContainer } from './_components';

import './AppSettingsTab.scss';

interface FormProps {
  name: string | null;
  groupView: 'circle' | 'square' | 'bigSquare' | 'rectangle' | string;
}

const b = block('AppSettingsTab');
const s = block('SettingsTab');

const groupViewData = ['circle', 'square', 'bigSquare', 'rectangle'];

export const AppSettingsTab = () => {
  const initialFormData = {
    name: null,
    groupView: 'circle'
  };

  const dispatch = useAppDispatch();
  const history = useHistory();

  const [isDeleteOpen, setDeleteOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormProps>(initialFormData);

  const appState = useSelector((state: RootState) => state);
  const app = appState.appManager;

  useEffect(() => {
    setFormData((prevState) => ({
      ...prevState,
      name: app.name,
      groupView: app.settings?.groupView || 'circle'
    }));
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
          title: formData.name as string,
          settings: {
            groupView: formData.groupView as string
          }
        })
      );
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
        </div>

        <div className={s('filedSet', { noBorder: true })} style={{ marginBottom: 16 }}>
          <div className={s('fieldGroup')}>
            <p className={s('fieldLabel')}>Style for group stories</p>

            <div className={b('groupViewContainer')}>
              {groupViewData.map((item: string) => (
                <GroupViewContainer
                  handleSelect={() => handleChange({ fieldName: 'groupView', value: item })}
                  isActive={formData.groupView === item}
                  type={item}
                />
              ))}
            </div>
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

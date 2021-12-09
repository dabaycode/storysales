import React, { useState, useEffect } from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { informSlice } from '@features';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators } from '@utils';
import { Button } from '@custom';
import { IconSave, InputGroup, IconSaveFresh, IconAndroinFresh } from '@components';
import { FreshButton, FreshInput, FreshOutput } from '@components/fresh';
import { IconDisk } from '../../../../../../components/Icon';
import { RootState, useAppDispatch } from '../../../../../../store';
import {
  fetchUpdateApp,
  fetchRemoveApp
} from '../../../../../../features/appsManagerSlice/appsManagerSlice';

interface FormProps {
  id: string | null;
  instance: string | null;
}

const b = block('AppSettingsTab');
const s = block('SettingsTab');

export const AndroidSettingsTab = () => {
  const initialFormData = {
    id: null,
    instance: null
  };

  const app = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();

  const handleChange = ({ fieldName, value }: any) => {
    setFormData((prevState) => ({ ...prevState, [fieldName]: value }));
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();

    if (app) {
      dispatch(
        fetchUpdateApp({
          id: app.current as string,
          androidAppId: formData.id as string,
          settingAndroid: { ...app.settingAndroid, instance: formData.instance }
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

  const [formData, setFormData] = useState<FormProps>(initialFormData);

  useEffect(() => {
    setFormData({
      id: app.androidAppId as string,
      instance: app.settingAndroid ? app.settingAndroid.instance : ''
    });
  }, [app]);

  return (
    <form onSubmit={handleSubmit}>
      <div className={s('formHeader')}>
        <div className={s('formHeaderContent')}>
          <h1 className={s('formHeaderTitle')}>{app.name}</h1>

          <IconAndroinFresh className={s('formHeaderTitleIcon')} />
        </div>

        <FreshButton
          disabled={!formData.id}
          leftIcon={IconSaveFresh}
          size="md"
          text="Save settings"
          type="submit"
        />
      </div>

      <div className={s('formColumn')}>
        <div className={s('filedSet', { noBorder: true })}>
          <div className={s('fieldGroup')}>
            <p className={s('fieldLabel')}>Google Play package name</p>

            <FreshInput
              fieldName="id"
              invalid={!formData.id}
              placeholder="Google Play package name"
              type="text"
              value={formData.id as string}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className={s('filedSet', { noBorder: true })}>
          <div className={s('fieldGroup')}>
            <p className={s('fieldLabel')}>Add instance</p>

            <FreshInput
              fieldName="instance"
              invalid={!formData.instance}
              placeholder="Add Instance"
              type="text"
              value={formData.instance as string}
              onChange={handleChange}
            />

            <p className={b('desc')}>
              Instances are used to display multiple StorySDK components in different pages.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};

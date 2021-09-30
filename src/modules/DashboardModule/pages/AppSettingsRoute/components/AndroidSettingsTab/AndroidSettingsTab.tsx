import React, { useState, useEffect } from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { informSlice } from '@features';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators } from '@utils';
import { Button } from '@custom';
import { IconSave, InputGroup } from '@components';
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

export const AndroidSettingsTab = () => {
  const initialFormData = {
    id: null,
    instance: null
  };

  const app = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();

  const handleChangeId = (event: any) => {
    setFormData((prevState) => ({ ...prevState, id: event.target.value }));
  };

  const handleChangeIstance = (event: any) => {
    setFormData((prevState) => ({ ...prevState, instance: event.target.value }));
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
    <SettingsTabLayout title="Android Settings">
      <form onSubmit={handleSubmit}>
        <InputGroup
          input={{ name: 'name', value: formData.id as string }}
          label="Google Play package name*"
          meta={{
            touched: false,
            error: false,
            warning: false
          }}
          placeholder="Google Play package name*"
          type="text"
          onChange={handleChangeId}
        />

        <InputGroup
          className={`${b('descGroup')}`}
          iconClassName={`${b('labelIcon')}`}
          iconName="icon-disk"
          input={{ name: 'instance', value: formData.instance as string }}
          label="Add Instance"
          meta={{
            touched: false,
            error: false,
            warning: false
          }}
          placeholder="Add Instance"
          type="text"
          onChange={handleChangeIstance}
        />

        <p className={b('desc')}>
          Instances are used to display multiple StorySDK components in different pages.
        </p>

        <Button color="pink" leftIcon={IconSave} text="Save settings" type="submit" />
      </form>
    </SettingsTabLayout>
  );
};

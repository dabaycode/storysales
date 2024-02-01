import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { MessageTypes, informSlice } from '@features';
import { IconSaveFresh, IconIos } from '@components';
import { FreshButton, FreshInput } from '@components/_fresh';
import { RootState, useAppDispatch } from '../../../../../../store';
import { fetchUpdateApp } from '../../../../../../features/appsManagerSlice/appsManagerSlice';

interface FormProps {
  id: string | null;
  instance: string | null;
}

const b = block('AppSettingsTab');
const s = block('GroupSettingsTab');

export const IosSettingsTab = () => {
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

    if (app.current) {
      dispatch(
        fetchUpdateApp({
          id: app.current.id,
          iosAppId: formData.id as string,
          settingIos: { ...app.current.settingIos, instance: formData.instance }
        })
      ).then((res) => {
        dispatch(
          informSlice.actions.addMessage({
            type: MessageTypes.SUCCESS,
            text: 'Update successful'
          })
        );
      });
    }
  };

  const [formData, setFormData] = useState<FormProps>(initialFormData);

  useEffect(() => {
    setFormData({
      id: app.current?.iosAppId ?? '',
      instance: app.current?.settingIos ? app.current.settingIos.instance : ''
    });
  }, [app]);

  return (
    <form onSubmit={handleSubmit}>
      <div className={s('formHeader')}>
        <div className={s('formHeaderContent')}>
          <h1 className={s('formHeaderTitle')}>{app.current?.title}</h1>
          <IconIos className={s('formHeaderTitleIcon')} />
        </div>

        <FreshButton
          disabled={!formData.id}
          leftIcon={<IconSaveFresh />}
          size="md"
          text="Save settings"
          type="submit"
        />
      </div>

      <div className={s('formColumn')}>
        <div className={s('filedSet', { noBorder: true })}>
          <div className={s('fieldGroup')}>
            <p className={s('fieldLabel')}>Bundle ID</p>

            <FreshInput
              fieldName="id"
              invalid={!formData.id}
              placeholder="Bundle ID"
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

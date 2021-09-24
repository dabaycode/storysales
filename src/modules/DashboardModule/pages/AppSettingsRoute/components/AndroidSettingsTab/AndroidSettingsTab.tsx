import React, { useState } from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators } from '@utils';
import { Button } from '@custom';
import { IconSave, InputGroup } from '@components';

interface FormProps {
  id: string | null;
  istance: string | null;
}

const b = block('AppSettingsTab');

export const AndroidSettingsTab = () => {
  const initialFormData = {
    id: null,
    istance: null
  };

  const handleChangeId = (event: any) => {
    setFormData((prevState) => ({ ...prevState, id: event.target.value }));
  };

  const handleChangeIstance = (event: any) => {
    setFormData((prevState) => ({ ...prevState, istance: event.target.value }));
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
  };

  const [formData, setFormData] = useState<FormProps>(initialFormData);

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
          input={{ name: 'instance', value: formData.id as string }}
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

import React, { useEffect, useState } from 'react';
import { Field, reduxForm, Form } from 'redux-form';
import block from 'bem-cn';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators, Auth } from '@utils';
import { Button } from '@custom';
import { IconSave, InputGroup } from '@components';

import './AccountSettingsTab.scss';

interface FormProps {
  name: string | null;
  email: string | null;
}

const b = block('AccountSettingsTab');

export const AccountSettingsTab: React.FunctionComponent = () => {
  const initialFormData = {
    name: null,
    email: null
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
  };

  const handleChangeName = (event: any) => {
    setFormData((prevState) => ({ ...prevState, name: event.target.value }));
  };

  const handleChangeEmail = (event: any) => {
    setFormData((prevState) => ({ ...prevState, email: event.target.value }));
  };

  const [formData, setFormData] = useState<FormProps>(initialFormData);

  useEffect(() => {
    if (Auth.check) {
      setFormData({
        name: Auth.user?.fullName as string,
        email: Auth.user?.email as string
      });
    }
  }, []);

  return (
    <SettingsTabLayout title="Accounts Settings">
      <form onSubmit={handleSubmit}>
        <InputGroup
          input={{ name: 'name', value: formData.name as string }}
          label="Your Name"
          meta={{
            touched: false,
            error: false,
            warning: false
          }}
          placeholder="Your Name"
          type="text"
          onChange={handleChangeName}
        />

        <InputGroup
          input={{ name: 'email', value: formData.email as string }}
          label="Email"
          meta={{
            touched: false,
            error: false,
            warning: false
          }}
          placeholder="Email"
          type="text"
          onChange={handleChangeEmail}
        />

        <a className={b('link')}>Change Password</a>

        <Button color="pink" leftIcon={IconSave} text="Save settings" type="submit" />
      </form>
    </SettingsTabLayout>
  );
};

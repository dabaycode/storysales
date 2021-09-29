import React, { useEffect, useState } from 'react';
import { Field, reduxForm, Form } from 'redux-form';
import block from 'bem-cn';
import cn from 'classnames';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators, Auth } from '@utils';
import { Button } from '@custom';
import { IconSave, InputGroup, Output } from '@components';
import { ChangePasswordModal } from '../ChangePasswordModal/ChangePasswordModal';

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

  const handleChangePasswordClick = () => {
    fetch('https://api.diffapp.link/api/v1/auth/reset-password', {
      method: 'post',
      body: JSON.stringify({ email: Auth.user?.email })
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          setPasswordOpen(true);
        }
      });
  };

  const [isPasswordOpen, setPasswordOpen] = useState<boolean>(false);

  const [formData, setFormData] = useState<FormProps>(initialFormData);

  useEffect(() => {
    if (Auth.check) {
      setFormData({
        name: Auth.user?.fullName as string,
        email: Auth.user?.email as string
      });
    }
  }, []);

  const handleSubmitNewPasswordForm = (data: any) => {
    fetch('https://api.diffapp.link/api/v1/auth/new-password', {
      method: 'post',
      body: JSON.stringify(data)
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          Auth.updateStorage(response);
        }
      });
  };

  return (
    <>
      <SettingsTabLayout title="Account Settings">
        <form onSubmit={handleSubmit}>
          <Output isCopy={false} label="You Email" value={formData.email as string} />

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

          {/* <InputGroup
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
        /> */}

          <a
            className={b('link')}
            role="button"
            tabIndex={0}
            onClick={handleChangePasswordClick}
            onKeyDown={handleChangePasswordClick}
          >
            Change Password
          </a>

          <Button color="pink" leftIcon={IconSave} text="Save settings" type="submit" />
        </form>
      </SettingsTabLayout>

      <ChangePasswordModal
        handleSubmitNewPasswordForm={handleSubmitNewPasswordForm}
        isOpen={isPasswordOpen}
        onClose={() => setPasswordOpen(false)}
      />
    </>
  );
};

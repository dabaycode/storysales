import React, { useEffect, useState } from 'react';
import { Field, reduxForm, Form } from 'redux-form';
import block from 'bem-cn';
import cn from 'classnames';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators, Auth } from '@utils';
import { Button } from '@custom';
import { Output, IconSave, InputGroup, IconSaveFresh, IconIos } from '@components';
import { FreshButton, FreshInput, FreshOutput } from '@components/fresh';
import { ChangePasswordModal } from '../ChangePasswordModal/ChangePasswordModal';

import './AccountSettingsTab.scss';

interface FormProps {
  name: string | null;
  email: string | null;
}

const b = block('AccountSettingsTab');
const s = block('SettingsTab');

export const AccountSettingsTab: React.FunctionComponent = () => {
  const initialFormData = {
    name: null,
    email: null
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
  };

  const handleChange = ({ fieldName, value }: any) => {
    setFormData((prevState) => ({ ...prevState, [fieldName]: value }));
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
      <form onSubmit={handleSubmit}>
        <div className={s('formHeader')}>
          <h1 className={s('formHeaderTitle')}>Account settings</h1>

          <FreshButton
            disabled={!formData.name}
            leftIcon={IconSaveFresh}
            size="md"
            text="Save settings"
            type="submit"
          />
        </div>

        <div className={s('formColumn')}>
          <div className={s('filedSet', { noBorder: true })}>
            <div className={s('fieldGroup')}>
              <p className={s('fieldLabel')}>Email</p>

              <FreshOutput className={`${b('descGroup')}`} value={formData.email as string} />
            </div>
          </div>

          <div className={s('filedSet')}>
            <div className={s('fieldGroup')}>
              <p className={s('fieldLabel')}>Name</p>

              <FreshInput
                fieldName="name"
                invalid={!formData.name}
                placeholder="Name"
                type="text"
                value={formData.name as string}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <a
          className={s('link')}
          role="button"
          tabIndex={0}
          onClick={handleChangePasswordClick}
          onKeyDown={handleChangePasswordClick}
        >
          Change Password
        </a>
      </form>

      <ChangePasswordModal
        handleSubmitNewPasswordForm={handleSubmitNewPasswordForm}
        isOpen={isPasswordOpen}
        onClose={() => setPasswordOpen(false)}
      />
    </>
  );
};

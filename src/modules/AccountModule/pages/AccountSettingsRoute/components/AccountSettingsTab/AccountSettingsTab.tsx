import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import env from 'react-dotenv';
import { Auth } from '@utils';
import { FreshOutput, FreshDropInput } from '@components/fresh';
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

  // const handleChange = ({ fieldName, value }: any) => {
  //   setFormData((prevState) => ({ ...prevState, [fieldName]: value }));
  // };

  const handleChangePasswordClick = () => {
    fetch(
      `${
        process.env.TARGET_ENV === 'production'
          ? process.env.REACT_APP_API_URL_PRODUCTION
          : process.env.REACT_APP_API_URL
      }/auth/reset-password`,
      {
        method: 'post',
        body: JSON.stringify({ email: Auth.user?.email })
      }
    )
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
    fetch(
      `${
        process.env.TARGET_ENV === 'production'
          ? process.env.REACT_APP_API_URL_PRODUCTION
          : process.env.REACT_APP_API_URL
      }/auth/new-password`,
      {
        method: 'post',
        body: JSON.stringify(data)
      }
    )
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

          {/* TODO: Uncomment when user info can be changed */}

          {/* <FreshButton
            disabled={!formData.name}
            leftIcon={IconSaveFresh}
            size="md"
            text="Save settings"
            type="submit"
          /> */}
        </div>

        <div className={s('formColumn')}>
          <div className={s('filedSet', { noBorder: true })}>
            <div className={s('fieldGroup')}>
              <p className={s('fieldLabel')}>Email</p>

              <FreshOutput className={`${b('descGroup')}`} value={formData.email as string} />
            </div>
          </div>

          <div className={s('filedSet', { noBorder: true })}>
            <div className={s('fieldGroup')}>
              <p className={s('fieldLabel')}>Name</p>

              <FreshOutput className={`${b('descGroup')}`} value={formData.name as string} />

              {/* TODO: Uncomment when user info can be changed */}

              {/* 
              <FreshInput
                fieldName="name"
                invalid={!formData.name}
                placeholder="Name"
                type="text"
                value={formData.name as string}
                onChange={handleChange}
            /> */}
            </div>
          </div>

          {/* <div className={s('filedSet')}>
            <div className={s('fieldGroup')}>
              <p className={s('fieldLabel')}>Choose your language</p>

              <FreshDropInput value="test" />


            </div>
          </div> */}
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

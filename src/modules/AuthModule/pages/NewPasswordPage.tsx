import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import { NewPasswordForm } from '@forms';
import { informSlice } from '@features';
import { Auth } from '@utils';
import { AuthLayout } from '@layouts';
import { RootState, useAppDispatch } from '../../../store';
import { FooterLinks } from '../_components';

export const NewPasswordPage: React.FC = () => {
  const history = useHistory();
  const dispatch = useAppDispatch();

  const handleSubmit: FormSubmitHandler = (data) => {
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
          Auth.updateStorage(response.data);
          history.push('/dashboard');
        } else {
          dispatch(
            informSlice.actions.addMessage({
              type: 'error',
              text: 'Something went wrong'
            })
          );
        }
      });
  };

  return (
    <AuthLayout
      footer={
        <>
          <FooterLinks
            links={[
              {
                title: 'Sign In',
                href: '/'
              },
              {
                title: 'Sign Up',
                href: '/signup'
              },
              {
                title: 'Help',
                href: 'https://docs.storysdk.com/'
              }
            ]}
          />
        </>
      }
      template="form"
      title="New Password"
    >
      <NewPasswordForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

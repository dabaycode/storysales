import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory } from 'react-router-dom';
import { ResetPasswordForm } from '@forms';
import { informSlice } from '@features';
import env from 'react-dotenv';
import { AuthLayout } from '@layouts';
import { useAppDispatch } from '../../../store';
import { FooterLinks } from '../_components';

export const ResetPasswordPage: React.FC = () => {
  const history = useHistory();
  const dispatch = useAppDispatch();

  const handleSubmit: FormSubmitHandler = (data) => {
    fetch(
      `${
        env.TARGET_ENV === 'production' ? env.REACT_APP_API_URL_PRODUCTION : env.REACT_APP_API_URL
      }/auth/reset-password`,
      {
        method: 'post',
        body: JSON.stringify(data)
      }
    )
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          history.push('/auth/new-password');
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
      title="Reset Password"
    >
      <ResetPasswordForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

import React from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory } from 'react-router-dom';
import { ResetPasswordForm } from '@forms';
import { MessageTypes, informSlice } from '@features';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '@layouts';
import { useAppDispatch } from '../../../store';
import { FooterLinks } from '../_components';

export const ResetPasswordPage: React.FC = () => {
  const history = useHistory();
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const handleSubmit: FormSubmitHandler = (data) => {
    fetch(`${process.env.REACT_APP_API_URL}/auth/reset-password`, {
      method: 'post',
      body: JSON.stringify(data)
    })
      .then((r) => r.json())
      .then((response) => {
        if (!response.error) {
          history.push('/auth/new-password');
        } else {
          dispatch(
            informSlice.actions.addMessage({
              type: MessageTypes.ERROR,
              text: t('errors.somethingWentWrong')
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
                title: t('auth.signIn'),
                href: '/'
              },
              {
                title: t('auth.signUp'),
                href: '/signup'
              },
              {
                title: t('auth.help'),
                href: 'https://docs.storysdk.com/',
                isExternal: true
              }
            ]}
          />
        </>
      }
      template="form"
      title={t('auth.resetPassword')}
    >
      <ResetPasswordForm onSubmit={handleSubmit} />
    </AuthLayout>
  );
};

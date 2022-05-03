import React, { useEffect, useState } from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import axios from 'axios';
import { SignInForm } from '@forms';
import cn from 'classnames';
import { useSelector } from 'react-redux';
import { informSlice } from '@features';
import { AuthLayout } from '@layouts';
import { AuthPageConfirmMessage } from '../_components/AuthPageConfirmMessage';
import { RootState, useAppDispatch } from '../../../store';
import { FooterLinks } from '../_components';

export const ConfirmEmailPage: React.FunctionComponent = () => {
  const userState = useSelector((store: RootState) => store.user);
  const history = useHistory();
  const [isSending, setSending] = useState(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (localStorage.getItem('auth')) {
      history.push('/dashboard');
    } else if (!userState.user.email || userState.user.isEmailConfirmed) {
      history.push('/');
    }
  }, [history, userState]);

  const resendConfirmEmail = (email: string) => {
    fetch(
      `${
        process.env.TARGET_ENV === 'production'
          ? process.env.REACT_APP_API_URL_PRODUCTION
          : process.env.REACT_APP_API_URL
      }/auth/resend-confirm-email`,
      {
        method: 'post',
        body: JSON.stringify({ email })
      }
    )
      .then((r) => r.json())
      .then((response) => {
        if (response.error) {
          dispatch(
            informSlice.actions.addMessage({
              type: 'error',
              text: 'Something went wrong'
            })
          );
        }

        setSending(false);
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
                title: 'Help',
                href: 'https://docs.storysdk.com/'
              }
            ]}
          />
        </>
      }
      template="form"
      title="Congratulations"
    >
      <AuthPageConfirmMessage
        email={userState.user.email as string}
        isSending={isSending}
        onButtonClick={() => resendConfirmEmail(userState.user.email as string)}
      />
    </AuthLayout>
  );
};

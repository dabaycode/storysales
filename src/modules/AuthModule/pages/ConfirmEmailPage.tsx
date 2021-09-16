import React, { useEffect } from 'react';
// eslint-disable-next-line import/named
import { FormSubmitHandler } from 'redux-form';
import { useHistory, Link } from 'react-router-dom';
import axios from 'axios';
import { SignInForm } from '@forms';
import cn from 'classnames';
import { useSelector } from 'react-redux';
import { AuthLayout } from '@layouts';
import { AuthPageMessage } from '../_components/AuthPageMessage';
import { RootState } from '../../../store';

export const ConfirmEmailPage: React.FunctionComponent = () => {
  const userState = useSelector((store: RootState) => store.user);
  const history = useHistory();

  useEffect(() => {
    if (localStorage.getItem('auth')) {
      history.push('/dashboard');
    } else if (!userState.user.email || userState.user.isEmailConfirmed) {
      history.push('/');
    }
  }, [history, userState]);

  const handleSubmit: FormSubmitHandler = (data) => {
    // fetch('https://api.diffapp.link/api/v1/auth/sign-in', {
    //   method: 'post',
    //   body: JSON.stringify(data)
    // })
    //   .then((r) => r.json())
    //   .then((response) => {
    //     if (!response.error) {
    //       localStorage.setItem('auth', JSON.stringify(response));
    //       axios.defaults.headers.common = { Authorization: `Bearer ${response.access_token}` };
    //       history.push('/dashboard');
    //     }
    //   });
  };

  return (
    <AuthLayout footer={<Link to="/">Back to Login</Link>}>
      <AuthPageMessage
        email={userState.user.email as string}
        onClick={() => {
          console.log('test');
        }}
      />
      {/* <ResetPasswordForm onSubmit={handleSubmit} /> */}
    </AuthLayout>
  );
};

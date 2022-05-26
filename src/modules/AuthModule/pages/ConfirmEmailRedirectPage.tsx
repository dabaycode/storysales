import React, { useEffect } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { Auth } from '@utils';

export const ConfirmEmailRedirectPage: React.FunctionComponent = () => {
  const history = useHistory();
  const { token } = useParams<{ token: string }>();

  const userState = useSelector((store: RootState) => store.user);

  useEffect(() => {
    if (Auth.isLoggedIn && userState.user.isEmailConfirmed) {
      history.push('/dashboard');
    } else if (token) {
      fetch(`${process.env.REACT_APP_API_URL}/auth/confirm-email/${token}`, {
        method: 'get'
      }).then((res) => {
        if (res.status === 200) {
          alert('redirect to dashboard');
        } else {
          history.push('/');
        }
      });
    } else {
      history.push('/');
    }
  }, [history, token]);

  return null;
};

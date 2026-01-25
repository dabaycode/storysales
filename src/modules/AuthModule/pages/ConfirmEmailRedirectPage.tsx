import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import axios from 'axios';
import { Auth } from '@utils';

export const ConfirmEmailRedirectPage: React.FC = () => {
  const navigate = useNavigate();
  const { token } = useParams<{ token: string }>();
  const userState = useSelector((store: RootState) => store.user);

  useEffect(() => {
    if (Auth.isLoggedIn && userState.user.isEmailConfirmed) {
      navigate('/dashboard');
    } else if (token) {
      fetch(`${import.meta.env.VITE_API_URL}/auth/confirm-email/${token}`, {
        method: 'get'
      })
        .then((r) => r.json())
        .then((response) => {
          if (response.user) {
            Auth.setStorage({
              ...response,
              user: { ...response.user }
            });

            axios.defaults.headers.common = { Authorization: `Bearer ${response.access_token}` };

            navigate('/dashboard');
          } else {
            navigate('/');
          }
        })
        .catch(() => {
          navigate('/');
        });
    } else {
      navigate('/');
    }
  }, [history, token]);

  return null;
};

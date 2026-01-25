import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Auth } from '@utils';

export const MicrosoftAuthRedirectPage: React.FC = () => {
  const navigate = useNavigate();
  const searchParamsString = useLocation().search.substring(0);

  useEffect(() => {
    if (searchParamsString) {
      fetch(`${import.meta.env.VITE_API_URL}/auth/microsoft_callback${searchParamsString}`, {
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
  }, [history, searchParamsString]);

  return null;
};

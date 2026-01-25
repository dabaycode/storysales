import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export const JoinTheTeamRedirectPage: React.FC = () => {
  const navigate = useNavigate();
  const { appId, id } = useParams<{ appId: string; id: string }>();

  useEffect(() => {
    if (appId && id) {
      fetch(`${import.meta.env.VITE_API_URL}/apps/${appId}/collaborations/${id}/confirm`, {
        method: 'get'
      })
        .then((response) => {
          if (response.status === 200) {
            if (localStorage.getItem('auth')) {
              navigate(`/dashboard/${appId}/stories`);
            } else {
              navigate(`/?joinApp=${appId}`);
            }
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
  }, [history, appId, id]);

  return null;
};

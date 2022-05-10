import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { Auth } from './Auth';

export const AuthWrapper: React.FunctionComponent = (props) => {
  const { children } = props;
  const history = useHistory();

  useEffect(() => {
    Auth.refreshAccessToken();
  }, []);

  const authStorageData = Auth.storage;

  if (!authStorageData) {
    history.push('/');
  }

  return <>{children}</>;
};

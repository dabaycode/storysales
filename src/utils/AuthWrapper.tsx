import React from 'react';
import { useHistory } from 'react-router-dom';

export const AuthWrapper: React.FunctionComponent = (props) => {
  const { children } = props;
  const history = useHistory();

  const authStorageData = localStorage.getItem('auth');

  if (!authStorageData) {
    history.push('/signin');
  }

  return <>{children}</>;
};

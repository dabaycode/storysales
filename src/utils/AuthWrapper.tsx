import React, { useEffect } from 'react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import { Auth } from './Auth';

export const AuthWrapper: React.FunctionComponent = (props) => {
  const { children } = props;
  const history = useHistory();

  const authStorageData = Auth.getStorage();

  if (!authStorageData) {
    history.push('/');
  }

  // useEffect(() => {
  //   if (
  //     authStorageData &&
  //     new Date(authStorageData.expirationTime).getTime() > new Date().getTime()
  //   ) {
  //     axios({
  //       method: 'post',
  //       url: '/auth/refresh',
  //       data: {
  //         refresh_token: authStorageData.refreshToken
  //       }
  //     }).then((response: any) => {
  //       const accessData = {
  //         access_token: response.data.data.access_token,
  //         expiration_time: response.data.data.expiration_time,
  //         refresh_token: response.data.data.refresh_token
  //       };

  //       localStorage.setItem('auth', JSON.stringify({ ...authStorageData, ...accessData }));
  //       axios.defaults.headers.common = {
  //         Authorization: `Bearer ${response.access_token}`
  //       };
  //     });
  //   }
  // }, [authStorageData]);

  return <>{children}</>;
};

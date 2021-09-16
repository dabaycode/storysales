import React, { useEffect } from 'react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import { Auth } from './Auth';

export const AuthWrapper: React.FunctionComponent = (props) => {
  const { children } = props;
  const history = useHistory();

  const authStorageData = localStorage.getItem('auth');

  // if (!authStorageData) {
  //   history.push('/');
  // }

  // useEffect(() => {
  //   if (
  //     authStorageData &&
  //     new Date(Auth.getStorage().expirationTime).getTime() > new Date().getTime()
  //   ) {
  //     axios({
  //       method: 'post',
  //       url: '/auth/refresh',
  //       data: {
  //         refresh_token: Auth.getStorage().refreshToken
  //       }
  //     }).then((response: any) => {
  //       localStorage.setItem('auth', JSON.stringify(response.data));
  //       axios.defaults.headers.common = {
  //         Authorization: `Bearer ${response.access_token}`
  //       };
  //     });
  //   }
  // }, [authStorageData]);

  return <>{children}</>;
};

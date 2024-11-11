import React from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { PublicClientApplication } from '@azure/msal-browser';
import { MsalProvider } from '@azure/msal-react';
import { Auth, createAxiosResponseInterceptor } from '@utils';
import { msalConfig } from './authConfig';
import { App } from './App';
import 'emoji-mart/css/emoji-mart.css';
import 'react-loading-skeleton/dist/skeleton.css';
import './i18n/i18n';
import '@storysdk/core/dist/bundle.css';
import './index.scss';

axios.defaults.baseURL = process.env.REACT_APP_API_URL;
createAxiosResponseInterceptor();

const msalInstance = new PublicClientApplication(msalConfig);

if (Auth.isLoggedIn && Auth.accessToken) {
  axios.defaults.headers.common = {
    Authorization: `Bearer ${Auth.accessToken}`
  };
}

ReactDOM.render(
  // <MsalProvider instance={msalInstance}>
  //   <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID ?? ''}>
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  //   </GoogleOAuthProvider>
  // </MsalProvider>
  document.getElementById('root')
);

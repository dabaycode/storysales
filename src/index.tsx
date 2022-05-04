import React from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import env from 'react-dotenv';
import { Auth, createAxiosResponseInterceptor } from '@utils';
import { App } from './App';
import 'typeface-roboto';
import 'typeface-inter';
import 'typeface-open-sans';
import 'emoji-mart/css/emoji-mart.css';
import 'react-loading-skeleton/dist/skeleton.css';
import './index.scss';

axios.defaults.baseURL =
  env.TARGET_ENV === 'production' ? env.REACT_APP_API_URL_PRODUCTION : env.REACT_APP_API_URL;
createAxiosResponseInterceptor();

if (Auth.check && Auth.accessToken) {
  axios.defaults.headers.common = {
    Authorization: `Bearer ${Auth.accessToken}`
  };
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

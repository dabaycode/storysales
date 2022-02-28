import React from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import { Auth, createAxiosResponseInterceptor } from '@utils';
import { App } from './App';
import 'typeface-roboto';
import 'typeface-inter';
import 'typeface-open-sans';
import 'emoji-mart/css/emoji-mart.css';
import 'react-loading-skeleton/dist/skeleton.css';
import './index.scss';

axios.defaults.baseURL = 'https://api.diffapp.link/api/v1';
createAxiosResponseInterceptor();

if (Auth.check && Auth.accessToken) {
  axios.defaults.headers.common = {
    Authorization: `Bearer ${Auth.accessToken}`,
    'Accept-Language': 'en'
  };
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

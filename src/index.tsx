import React from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import { App } from './App';
import 'emoji-mart/css/emoji-mart.css';
import './index.scss';

axios.defaults.baseURL = 'https://app.diffapp.link/api/v1';
if (localStorage.getItem('auth')) {
  const authData = JSON.parse(localStorage.getItem('auth') as string);

  axios.defaults.headers.common.Authorization = authData.access_token;
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

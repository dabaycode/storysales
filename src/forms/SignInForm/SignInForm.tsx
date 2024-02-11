import React, { useState } from 'react';
import { Field, reduxForm } from 'redux-form';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { TokenResponse } from '@react-oauth/google';
import axios from 'axios';
import { validators, renderLightField } from '@utils';
import { IconGoogle } from '@components';
import { FreshButton } from '@components/_fresh';
import './SignInForm.scss';

const b = block('SignInForm');

export const SignInForm = reduxForm({
  form: 'signIn'
})((props) => {
  const { handleSubmit, submitting, invalid, pristine } = props;
  const { t } = useTranslation();

  const [googleUserData, setGoogleUserData] = useState<TokenResponse>();

  const gLogin = () => {
    fetch(`${process.env.REACT_APP_API_URL}/auth/google_login`, {
      method: 'GET',
      credentials: 'same-origin'
      // headers: {
      //   withCredentials: 'true',
      //   'Access-Control-Allow-Credentials': 'true'
      // }
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error('Network response was not ok.');
      })
      .then((data) => {
        if (data.data && !data.error) {
          window.open(data.data, '_self');
        } else {
          console.log(data.error);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // const gLogin = useGoogleLogin({
  //   onSuccess: (codeResponse: TokenResponse) => setGoogleUserData(codeResponse),
  //   onError: (error) => console.log('Login Failed:', error)
  // });

  // useEffect(() => {
  //   if (googleUserData) {
  //     axios
  //       .get(
  //         `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${googleUserData.access_token}`,
  //         {
  //           headers: {
  //             Authorization: `Bearer ${googleUserData.access_token}`,
  //             Accept: 'application/json'
  //           }
  //         }
  //       )
  //       .then((res) => {
  //         console.log(res.data);
  //       })
  //       .catch((err) => console.log(err));
  //   }
  // }, [googleUserData]);

  return (
    <form className={b()} onSubmit={handleSubmit}>
      <div className={b('socialContainer')}>
        <FreshButton
          className={b('btn')}
          color="transparent-grey-light"
          leftIcon={<IconGoogle className={b('btnIcon').toString()} />}
          text={t('auth.signInWithGoogle')}
          onClick={gLogin}
        />
      </div>

      <Field
        component={renderLightField}
        label={t('auth.email')}
        name="email"
        placeholder={t('auth.email')}
        type="email"
        validate={[validators.required, validators.email]}
      />
      <Field
        component={renderLightField}
        label={t('auth.password')}
        name="password"
        placeholder={t('auth.password')}
        type="password"
        validate={[validators.required]}
      />
      <FreshButton
        className={b('btn').toString()}
        disabled={invalid || submitting || pristine}
        text={t('auth.signIn')}
        type="submit"
      />
    </form>
  );
});

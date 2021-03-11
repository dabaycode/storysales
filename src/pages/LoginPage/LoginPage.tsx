import React, { useCallback } from 'react';
import { observer } from 'mobx-react';
import { withRouter } from 'react-router-dom';
import { AuthLayout } from '@layouts';
// import { authStore } from '_store';
import { LOGIN_ROUTE } from '@constants';
import { LoginForm } from './_components';

const Footer = () => (
  <>
    <a className="text-black" href="/reset-password">
      Forget Password
    </a>
    <span className="mx-0_5">-</span>
    <a className="text-black" href="/signup">
      Sign Up
    </a>
    <span className="mx-0_5">-</span>
    <a className="text-black" href="/help">
      Help
    </a>
  </>
);

// const [form, setForm] = useState({});

// const handleSubmit = useCallback(() => {
//   authStore.login(form);
// });
export const LoginPage = observer(
  withRouter(({ history }) => {
    const handleGoLogin = useCallback(() => {
      history.replace(LOGIN_ROUTE);
    }, [history]);

    return (
      <AuthLayout footer={Footer} title="Sign In to StorySDK">
        <LoginForm />
      </AuthLayout>
    );
  })
);

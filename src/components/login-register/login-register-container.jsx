import React, {useState} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames'
import { Row, Col } from 'reactstrap';
import Modal from 'components/modal/modal';
import Button from 'components/button/button';
import {
  LoginForm,
  SignupForm,
  NewPasswordForm,
  ResetPasswordForm
} from './forms/index'

const variants = {
  LOGIN: 'login',
  REGISTER: 'signup',
  RESET_PASSWORD: 'reset-password',
  NEW_PASSWORD: 'new-password',
}

const LoginRegisterContainer = ({ variant, className, sectionClassName }) => {
  const isLoginOrRegister = [variants.LOGIN, variants.REGISTER].includes(variant);
  const isLogin = [variants.LOGIN].includes(variant);
  const isRegister = [variants.REGISTER].includes(variant);
  const isResetPassword = [variants.RESET_PASSWORD].includes(variant);
  const isNewPassword = [variants.NEW_PASSWORD].includes(variant);

  let title = '';
  switch (variant) {
    case variants.LOGIN:
      title = 'Sign In to StorySDK';
      break;
    case variants.REGISTER:
      title = 'Sign Up to StorySDK';
      break;
    case variants.RESET_PASSWORD:
      title = 'Reset Password';
      break;
    case variants.NEW_PASSWORD:
      title = 'New Password';
      break;
    default:
      title = '';
  }

  const containerClasses = classNames('login-register-container justify-content-center', className);
  const sectionClasses = classNames('login-register-section d-flex flex-column', sectionClassName);
  const titleClasses = 'login-register-title h4 mb-1_25 text-center';
  const footerClasses = 'mt-1_25 text-center';
  const footerLinkClasses = 'text-black';
  const footerSepClasses = 'mx-0_5';

  return (
    <Row noGutters className={containerClasses}>
      <Col xs={4}>
        <section className={sectionClasses}>
          <h1 className={titleClasses}>
            {title}
          </h1>
          <div id="login-register-container">
            <Modal isStatic container="login-register-container">
              {isLoginOrRegister && (
                <div className="p-1_875">
                  {isRegister && (
                    <Button color="white" text="Sign Up with Google" iconName="google" block />
                  )}
                  {isLogin && (
                    <Button color="white" text="Login with Google" iconName="google" block />
                  )}
                </div>
              )}
              <div className="p-1_875 border-top border-white border-opacity-20">
                {isLogin && (
                  <LoginForm />
                )}
                {isRegister && (
                  <SignupForm />
                )}
                {isResetPassword && (
                  <ResetPasswordForm />
                )}
                {isNewPassword && (
                  <NewPasswordForm />
                )}
              </div>
            </Modal>
          </div>
          {isRegister && (
            <footer className={footerClasses}>
              <a className={footerLinkClasses} href="/login">Login</a>
              <span className={footerSepClasses}>-</span>
              <a className={footerLinkClasses} href="/help">Help</a>
            </footer>
          )}
          {isLogin && (
            <footer className={footerClasses}>
              <a className={footerLinkClasses} href="/reset-password">Forget Password</a>
              <span className={footerSepClasses}>-</span>
              <a className={footerLinkClasses} href="/signup">Sign Up</a>
              <span className={footerSepClasses}>-</span>
              <a className={footerLinkClasses} href="/help">Help</a>
            </footer>
          )}
          {(isResetPassword || isNewPassword) && (
            <footer className={footerClasses}>
              <a className={footerLinkClasses} href="/login">Back to Login</a>
            </footer>
          )}
        </section>
      </Col>
    </Row>
  );
};

LoginRegisterContainer.propTypes = {
  variant: PropTypes.string,
  className: PropTypes.string,
  sectionClassName: PropTypes.string,
};

LoginRegisterContainer.defaultProps = {
  variant: 'login', // login signup news-password reset-password
  className: '',
  sectionClassName: '',
};

export default LoginRegisterContainer;

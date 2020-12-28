import React, {useState} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames'
import { v4 as uuidv4 } from 'uuid';
import { Row, Col } from 'reactstrap';
import Modal from '../modal/modal';
import Button from '../button/button';
import LoginForm from './login-form';
import RegisterForm from './register-form';
import NewPasswordForm from './new-password-form';
import ResetPasswordForm from './reset-password-form';

const variants = {
  LOGIN: 'login',
  REGISTER: 'register',
  RESET_PASSWORD: 'reset_password',
  NEW_PASSWORD: 'new_password',
}

const LoginRegisterContainer = ({ className, sectionClassName }) => {
  const [variant, setVariant] = useState('register');
  const [id] = useState(() => uuidv4());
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
          <div id={id}>
            <Modal isStatic container={id}>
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
                  <RegisterForm />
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
              <a className={footerLinkClasses} href="#" onClick={() => setVariant('login')}>Login</a>
              <span className={footerSepClasses}>-</span>
              <a className={footerLinkClasses} href="">Help</a>
            </footer>
          )}
          {isLogin && (
            <footer className={footerClasses}>
              <a className={footerLinkClasses} href="#" onClick={() => setVariant('reset_password')}>Forget Password</a>
              <span className={footerSepClasses}>-</span>
              <a className={footerLinkClasses} href="#" onClick={() => setVariant('register')}>Sign Up</a>
              <span className={footerSepClasses}>-</span>
              <a className={footerLinkClasses} href="">Help</a>
            </footer>
          )}
          {(isResetPassword || isNewPassword) && (
            <footer className={footerClasses}>
              <a className={footerLinkClasses} href="#" onClick={() => setVariant('login')}>Back to Login</a>
            </footer>
          )}
        </section>
      </Col>
    </Row>
  );
};

LoginRegisterContainer.propTypes = {
  className: PropTypes.string,
  sectionClassName: PropTypes.string,
};

LoginRegisterContainer.defaultProps = {
  className: '',
  sectionClassName: '',
};

export default LoginRegisterContainer;

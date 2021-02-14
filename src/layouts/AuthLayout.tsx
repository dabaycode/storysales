import React from 'react';
import cn from 'classnames';
import { Row, Col } from 'reactstrap';
import { Modal } from 'components/modal';
import { Button } from 'components/button';

type PropsType = {
  withGoogle?: boolean;
  title: string;
  googleTitle?: string;
  form: React.ElementType<any>;
  footer: React.ElementType<any>;
};

export const AuthContainer = ({
  withGoogle = false,
  title = '',
  googleTitle = '',
  form: Form,
  footer: Footer
}: PropsType) => {
  const containerClasses = cn('login-register-container justify-content-center');
  const sectionClasses = cn('login-register-section d-flex flex-column');

  return (
    <Row className={containerClasses} noGutters>
      <Col xs={4}>
        <section className={sectionClasses}>
          <h1 className="login-register-title h4 mb-1_25 text-center">{title}</h1>
          <div id="login-register-container">
            <Modal container="login-register-container" isStatic>
              {withGoogle && (
                <div className="p-1_875">
                  <Button block color="white" iconName="google" text={googleTitle} />
                </div>
              )}
              <div className="p-1_875 border-top border-white border-opacity-20">
                <Form />
              </div>
            </Modal>
          </div>
          <Footer />
        </section>
      </Col>
    </Row>
  );
};

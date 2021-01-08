import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Form } from 'reactstrap';
import Button from 'components/button/button';
import Input from 'components/input/input';
import { FormGroup, FormLabel as Label } from 'components/form/index';

const FormComponent = ({ className }) => {
  const formClasses = classNames('login-form',
    className,
  );

  return (
    <Form className={formClasses}>
      <fieldset>
        <FormGroup>
          <Label required>
            Email
          </Label>
          <Input type="text" placeholder="Email" text="seraleev.viktor@gmail.com" required color="black" />
        </FormGroup>
        <FormGroup>
          <Label>Password</Label>
          <Input type="password" placeholder="Password" required color="black" />
        </FormGroup>
        <div className="mt-1_25">
          <Button color="primary" text="Login" block />
        </div>
      </fieldset>
    </Form>
  );
};

FormComponent.propTypes = {
  className: PropTypes.string,
};

FormComponent.defaultProps = {
  className: '',
};

export default FormComponent;

import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Form } from 'reactstrap';
import FormGroup from '../form/form-group';
import Label from '../form/label';
import Input from '../input/input';
import Button from '../button/button';
import FormText from "../form/form-text";

const FormComponent = ({ className }) => {
  const formClasses = classNames('new-password-form',
    className,
  );

  return (
    <Form className={formClasses} action="">
      <fieldset>
        <FormGroup>
          <Label required>
            Code from email
          </Label>
          <Input type="text" placeholder="Enter Code" required color="black" />
        </FormGroup>
        <FormGroup>
          <Label required>
            New Password
          </Label>
          <Input type="password" placeholder="password" required iconName="view" iconPosition="right" color="black" />
          <FormText>Password must contain at least 8 characters</FormText>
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

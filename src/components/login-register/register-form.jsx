import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Form, CustomInput } from 'reactstrap';
import FormGroup from '../form/form-group';
import Label from '../form/label';
import Alert from '../form/form-alert';
import Input from '../input/input';
import Button from '../button/button';

const FormComponent = ({ className }) => {
  const formClasses = classNames('register-form',
    className,
  )

  return (
    <Form className={formClasses} action="">
      <fieldset>
        <FormGroup>
          <Label required>
            Email
          </Label>
          <Input type="text" placeholder="Enter email" text="seraleev.viktor@gmail.com" required color="black" />
        </FormGroup>
        <FormGroup>
          <Label required>
            Full Name
          </Label>
          <Input type="text" placeholder="Full Name" required color="black" />
        </FormGroup>
        <FormGroup>
          <Label>Password</Label>
          <Input type="password" placeholder="Password" required color="black" />
        </FormGroup>
        <div className="my-1_25">
          <CustomInput type="checkbox" id="accept" htmlFor="accept">
            Can't click this label to check!
          </CustomInput>
        </div>
        <div className="my-1_25">
          <CustomInput type="checkbox" id="accept" htmlFor="accept">
            <span>↪ </span>
            Can&apos;t click this label to check!
          </CustomInput>
        </div>
        <Alert>
          Oops! No user exists with such email.
        </Alert>
        <div className="mt-1_25">
          <Button color="primary" text="Sign Up" block />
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

import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Form } from 'reactstrap';
import { Button } from 'components/button';
import Input from 'components/input/input';
import { FormGroup, FormLabel as Label, FormText } from 'components/form';

const FormComponent = ({ className }) => {
  const formClasses = classNames('new-password-form', className);

  return (
    <Form action="" className={formClasses}>
      <fieldset>
        <FormGroup>
          <Label required>Code from email</Label>
          <Input color="black" placeholder="Enter Code" required type="text" />
        </FormGroup>
        <FormGroup>
          <Label required>New Password</Label>
          <Input
            color="black"
            iconName="view"
            iconPosition="right"
            placeholder="password"
            required
            type="password"
          />
          <FormText>Password must contain at least 8 characters</FormText>
        </FormGroup>
        <div className="mt-1_25">
          <Button block color="primary" text="Login" />
        </div>
      </fieldset>
    </Form>
  );
};

FormComponent.propTypes = {
  className: PropTypes.string
};

FormComponent.defaultProps = {
  className: ''
};

export default FormComponent;

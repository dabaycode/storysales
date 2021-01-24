import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Form } from 'reactstrap';
import { Button } from 'components/button';
import Input from 'components/input/input';
import { FormGroup, FormLabel as Label } from 'components/form';

const FormComponent = ({ className }) => {
  const formClasses = classNames('login-form', className);

  return (
    <Form className={formClasses}>
      <fieldset>
        <FormGroup>
          <Label required>Email</Label>
          <Input
            color="black"
            placeholder="Email"
            required
            text="seraleev.viktor@gmail.com"
            type="text"
          />
        </FormGroup>
        <FormGroup>
          <Label>Password</Label>
          <Input color="black" placeholder="Password" required type="password" />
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

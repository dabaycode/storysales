import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Form } from 'reactstrap';
import { Button } from 'components/button';
import Input from 'components/input/input';
import { FormGroup, FormLabel as Label } from 'components/form';

const FormComponent = ({ className }) => {
  const formClasses = classNames('reset-password-form', className);

  return (
    <Form action="" className={formClasses}>
      <fieldset>
        <FormGroup>
          <Label required>Email</Label>
          <Input color="black" placeholder="Email" required type="text" />
        </FormGroup>
        <div className="mt-1_25">
          <Button block color="primary" text="Reset password" />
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

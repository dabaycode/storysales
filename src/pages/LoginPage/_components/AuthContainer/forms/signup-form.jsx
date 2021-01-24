import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Form, CustomInput } from 'reactstrap';
import { Button } from 'components/button';
import { Input, PasswordInput } from 'components/input/index';
import { FormGroup, FormLabel as Label, FormAlert } from 'components/form';

const FormComponent = ({ className }) => {
  const formClasses = classNames('register-form', className);

  return (
    <Form action="" className={formClasses}>
      <fieldset>
        <FormGroup>
          <Label invalid required>
            Email
          </Label>
          <Input
            color="black"
            invalid
            placeholder="Enter email"
            required
            text="seraleev.viktor@gmail.com"
            type="text"
          />
        </FormGroup>
        <FormGroup>
          <Label required>Full Name</Label>
          <Input color="black" placeholder="Full Name" required type="text" />
        </FormGroup>
        <FormGroup>
          <Label>Password</Label>
          <PasswordInput color="black" placeholder="Password" required type="text" />
        </FormGroup>
        <div className="my-1_25">
          <CustomInput
            htmlFor="accept"
            id="accept"
            label={
              <span className="text-primary">
                <span>↪ </span>
{' '}
Can&apos;t click this label to check!
</span>
            }
            type="checkbox"
          />
        </div>
        <FormAlert>Oops! No user exists with such email.</FormAlert>
        <div className="mt-1_25">
          <Button block color="primary" text="Sign Up" />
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

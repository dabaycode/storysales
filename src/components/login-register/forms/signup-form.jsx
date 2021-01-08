import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Form, CustomInput } from 'reactstrap';
import Button from 'components/button/button';
import { Input, PasswordInput } from 'components/input/index';
import { FormGroup, FormLabel as Label, FormAlert } from 'components/form/index';

const FormComponent = ({ className }) => {
  const formClasses = classNames('register-form',
    className,
  )

  return (
    <Form className={formClasses} action="">
      <fieldset>
        <FormGroup>
          <Label required invalid>
            Email
          </Label>
          <Input type="text" placeholder="Enter email" text="seraleev.viktor@gmail.com" required color="black" invalid />
        </FormGroup>
        <FormGroup>
          <Label required>
            Full Name
          </Label>
          <Input type="text" placeholder="Full Name" required color="black" />
        </FormGroup>
        <FormGroup>
          <Label>Password</Label>
          <PasswordInput type="text" placeholder="Password" required color="black" />
        </FormGroup>
        <div className="my-1_25">
          <CustomInput
            type="checkbox"
            id="accept"
            htmlFor="accept"
            label={(
              <span className="text-primary">
                <span>↪ </span>
                {' '}
                Can&apos;t click this label to check!
              </span>
            )}
          />
        </div>
        <FormAlert>
          Oops! No user exists with such email.
        </FormAlert>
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

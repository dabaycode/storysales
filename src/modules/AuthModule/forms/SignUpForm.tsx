import React from 'react';
import { Field, reduxForm, InjectedFormProps } from 'redux-form';

const SignUpForm: React.FunctionComponent<InjectedFormProps> = (props) => {
  const { handleSubmit } = props;

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <Field component="input" name="email" type="email" />
      </div>
      <div>
        <Field component="input" name="fullName" type="text" />
      </div>
      <div>
        <Field component="input" name="password" type="password" />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default reduxForm({
  form: 'signup'
})(SignUpForm);

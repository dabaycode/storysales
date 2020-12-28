import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { FormText } from 'reactstrap';

export const colors = {
  BLACK: 'black',
  WHITE: 'white',
}

const FormTextComponent = ({ className, children, color, ...props }) => {
  const hasClassName = className;

  const textClasses = classNames('form-text text-xs text-opacity-50 mt-0_5 d-block', {
    'text-white': !hasClassName && color === colors.WHITE,
    'text-black': !hasClassName && color === colors.BLACK,
  }, className);

  return (
    <FormText className={textClasses} {...props}>
      {children}
    </FormText>
  );
};

FormTextComponent.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]).isRequired,
  color: PropTypes.string,
  className: PropTypes.string,
};

FormTextComponent.defaultProps = {
  color: colors.WHITE,
  className: '',
};

export default FormTextComponent;

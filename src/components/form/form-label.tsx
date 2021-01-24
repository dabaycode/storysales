import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Label } from 'reactstrap';
import Icon from 'components/icon/icon';

export const colors = {
  BLACK: 'black',
  WHITE: 'white'
};

export const LabelComponent = ({
  className,
  iconName,
  iconClassName,
  helpText,
  color,
  invalid,
  active,
  children,
  required,
  ...props
}) => {
  const hasIcon = !!iconName;
  const hasIconClassName = !!iconClassName;
  const valid = !invalid;

  const labelClasses = classNames(
    'form-label mb-0_5 d-flex align-items-center flex-nowrap',
    {
      'text-white': valid && color === colors.WHITE,
      'text-black': valid && color === colors.BLACK,
      'text-opacity-50': !active,
      'text-danger': invalid
    },
    className
  );

  const iconClasses = classNames(
    'form-label-icon w-1_125 h-1_125 mr-0_5',
    {
      'text-white text-opacity-50': !hasIconClassName && [colors.WHITE].includes(color),
      'text-black text-opacity-50': !hasIconClassName && [colors.BLACK].includes(color)
    },
    iconClassName
  );

  const iconQuestionClasses = classNames('w-0_75 h-0_75 ml-0_375', {
    'text-white text-opacity-50': [colors.WHITE].includes(color),
    'text-black text-opacity-50': [colors.BLACK].includes(color)
  });

  return (
    <Label className={labelClasses} {...props}>
      {invalid && <span className="mr-0_5">↪</span>}
      {hasIcon && <Icon className={iconClasses} name={iconName} />}
      {children}
      {required && <sup>*</sup>}
      {helpText && (
        <span title={helpText}>
          <Icon className={iconQuestionClasses} name="question" />
        </span>
      )}
    </Label>
  );
};

LabelComponent.propTypes = {
  iconName: PropTypes.string,
  iconClassName: PropTypes.string,
  helpText: PropTypes.string,
  color: PropTypes.string,
  invalid: PropTypes.bool,
  active: PropTypes.bool,
  required: PropTypes.bool,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired,
  className: PropTypes.string
};

LabelComponent.defaultProps = {
  iconName: '',
  iconClassName: '',
  helpText: '',
  color: colors.WHITE,
  invalid: false,
  active: false,
  required: false,
  className: ''
};

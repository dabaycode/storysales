import React from 'react';
import PropTypes from 'prop-types';
import { DropdownToggle } from 'reactstrap';
import Button from 'components/button/button';

const DropdownToggleComponent = ({ component, ...props }) => {
  const Component = component;

  if (component) {
    return (
      <div className="d-flex flex-row flex-nowrap">
        <DropdownToggle split color="link" className="w-0 px-0 flex-basis-0" />
        <Component {...props} />
      </div>
    )
  }

  return (
    <div className="d-flex flex-row flex-nowrap">
      <DropdownToggle split color="link" className="w-0 px-0" />
      <Button {...props} />
    </div>
  )
};

DropdownToggleComponent.propTypes = {
  component: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
};

DropdownToggleComponent.defaultProps = {
  component: null,
};

export default DropdownToggleComponent;
